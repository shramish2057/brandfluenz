import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Hr,
  Preview,
} from "@react-email/components";

interface WelcomeEmailProps {
  position: number;
  referralCode: string;
}

const baseUrl = "https://brandfluenz.de";

export default function WelcomeEmail({
  position,
  referralCode,
}: WelcomeEmailProps) {
  const inviteLink = `${baseUrl}/invite/${referralCode}`;

  return (
    <Html lang="de">
      <Head />
      <Preview>{`Du bist jetzt auf der Brandfluenz Warteliste — Creator #${position}`}</Preview>
      <Body style={body}>
        <Container style={container}>
          {/* Banner */}
          <Section style={banner}>
            <Text style={bannerLogo}>Bf</Text>
            <Text style={bannerHeading}>
              Welcome to the Brandfluenz Community
            </Text>
          </Section>

          {/* Content */}
          <Section style={content}>
            <Text style={heading}>
              Glückwunsch, du bist jetzt auf der Brandfluenz Warteliste.
            </Text>

            <Text style={positionBadge}>
              Deine aktuelle Position: Creator #{position}
            </Text>

            <Text style={paragraph}>
              Wir bauen aktuell das Brandfluenz Creator Netzwerk auf und nehmen
              die ersten Creators für den frühen Zugang auf.
            </Text>

            <Hr style={divider} />

            <Text style={subheading}>Rücke auf der Warteliste vor</Text>

            <Text style={paragraph}>
              Du kannst deine Position verbessern, indem du andere Creators
              einlädst.
            </Text>

            <Text style={linkBox}>{inviteLink}</Text>

            <Section style={ctaContainer}>
              <Link href={inviteLink} style={ctaButton}>
                Einladungslink ansehen
              </Link>
            </Section>

            <Hr style={divider} />

            <Text style={paragraph}>
              Sobald Brandfluenz startet und erste Kampagnen verfügbar sind,
              informieren wir dich per E-Mail.
            </Text>

            <Text style={closing}>
              Viele Grüße
              <br />
              Das Brandfluenz Team
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              &copy; 2026 Brandfluenz. Ein Projekt der TEI Group.
            </Text>
            <Text style={footerText}>
              <Link href={baseUrl} style={footerLink}>
                brandfluenz.de
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// — Styles —

const body: React.CSSProperties = {
  backgroundColor: "#F7F7F5",
  fontFamily:
    "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  margin: 0,
  padding: 0,
};

const container: React.CSSProperties = {
  maxWidth: "560px",
  margin: "0 auto",
};

const banner: React.CSSProperties = {
  backgroundColor: "#111111",
  padding: "40px 40px 36px",
  borderRadius: "8px 8px 0 0",
  textAlign: "center" as const,
};

const bannerLogo: React.CSSProperties = {
  fontSize: "28px",
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontStyle: "italic",
  color: "#FF5C35",
  margin: "0 0 16px",
};

const bannerHeading: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 600,
  color: "#F5F5F3",
  margin: 0,
  letterSpacing: "-0.3px",
};

const content: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  padding: "40px",
};

const heading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 600,
  color: "#111111",
  lineHeight: "1.4",
  margin: "0 0 20px",
};

const subheading: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  color: "#111111",
  margin: "0 0 8px",
};

const positionBadge: React.CSSProperties = {
  display: "inline-block",
  fontSize: "14px",
  fontWeight: 600,
  color: "#FF5C35",
  backgroundColor: "#FFF5F2",
  padding: "8px 16px",
  borderRadius: "4px",
  margin: "0 0 24px",
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#555555",
  margin: "0 0 16px",
};

const linkBox: React.CSSProperties = {
  fontSize: "14px",
  fontFamily: "monospace",
  color: "#111111",
  backgroundColor: "#F7F7F5",
  padding: "12px 16px",
  borderRadius: "4px",
  border: "1px solid #E5E5E3",
  margin: "0 0 24px",
  wordBreak: "break-all" as const,
};

const ctaContainer: React.CSSProperties = {
  textAlign: "center" as const,
  margin: "0 0 32px",
};

const ctaButton: React.CSSProperties = {
  display: "inline-block",
  fontSize: "14px",
  fontWeight: 600,
  color: "#FFFFFF",
  backgroundColor: "#FF5C35",
  padding: "12px 28px",
  borderRadius: "4px",
  textDecoration: "none",
};

const divider: React.CSSProperties = {
  borderColor: "#E5E5E3",
  margin: "28px 0",
};

const closing: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#555555",
  margin: "24px 0 0",
};

const footer: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  padding: "20px 40px 28px",
  borderTop: "1px solid #E5E5E3",
  borderRadius: "0 0 8px 8px",
  textAlign: "center" as const,
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  color: "#888888",
  margin: "0 0 4px",
};

const footerLink: React.CSSProperties = {
  color: "#FF5C35",
  textDecoration: "none",
};
