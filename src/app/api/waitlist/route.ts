import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { generateReferralCode } from "@/lib/referral";
import WelcomeEmail from "@/emails/WelcomeEmail";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email, referredBy } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "E-Mail ist erforderlich." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Check for duplicate
    const { data: existing } = await supabase
      .from("creator_waitlist")
      .select("id")
      .eq("email", trimmedEmail)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Diese E-Mail ist bereits auf der Warteliste." },
        { status: 409 }
      );
    }

    // Generate unique referral code
    let referralCode = generateReferralCode();
    let attempts = 0;
    while (attempts < 5) {
      const { data: codeExists } = await supabase
        .from("creator_waitlist")
        .select("id")
        .eq("referral_code", referralCode)
        .single();

      if (!codeExists) break;
      referralCode = generateReferralCode();
      attempts++;
    }

    // Insert into waitlist
    const { error: insertError } = await supabase
      .from("creator_waitlist")
      .insert({
        email: trimmedEmail,
        referral_code: referralCode,
        referred_by: referredBy || null,
      });

    if (insertError) {
      // Handle race condition duplicate
      if (insertError.code === "23505") {
        return NextResponse.json(
          { error: "Diese E-Mail ist bereits auf der Warteliste." },
          { status: 409 }
        );
      }
      console.error("Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Etwas ist schiefgelaufen." },
        { status: 500 }
      );
    }

    // Calculate position
    const { count } = await supabase
      .from("creator_waitlist")
      .select("*", { count: "exact", head: true });

    const position = count ?? 1;

    // Send welcome email
    try {
      await resend.emails.send({
        from: "Brandfluenz <noreply@brandfluenz.de>",
        to: trimmedEmail,
        subject: `Du bist Creator #${position} auf der Brandfluenz Warteliste`,
        react: WelcomeEmail({ position, referralCode }),
      });
    } catch (emailError) {
      // Log but don't fail the signup if email fails
      console.error("Resend email error:", emailError);
    }

    return NextResponse.json({
      position,
      referralCode,
    });
  } catch {
    return NextResponse.json(
      { error: "Etwas ist schiefgelaufen." },
      { status: 500 }
    );
  }
}
