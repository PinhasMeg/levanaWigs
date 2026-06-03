import "./globals.css";

export const metadata = {
  title: "LevanaWigs | Perruques premium & formations",
  description:
    "LevanaWigs propose des perruques premium, des modeles modernes et une formation en ligne pour apprendre la pose et l'entretien."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
