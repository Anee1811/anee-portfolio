
import "./globals.css";

export const metadata = {
  title: "Anee | AI & Machine Learning Engineer",
  description:
    "Explore Anee's portfolio featuring Artificial Intelligence, Machine Learning, Generative AI, RAG and full-stack development projects.",
  keywords: [
    "Anee",
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "Python Developer",
    "RAG",
    "LangChain",
    "FastAPI",
  ],
  authors: [{ name: "Anee" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
