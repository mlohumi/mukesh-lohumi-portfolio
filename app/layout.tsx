import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Mukesh Lohumi | AI Engineer, Solution Architect & Chatbot Developer",
  description:
    "Mukesh Lohumi builds enterprise AI systems, RAG pipelines, conversational platforms, and cloud-ready backend products.",
  keywords: [
    "Mukesh Lohumi",
    "AI Engineer",
    "Solution Architect",
    "Chatbot Developer",
    "LLM Engineer",
    "RAG Systems",
    "Enterprise AI",
    "Backend Architecture",
  ],
  openGraph: {
    title: "Mukesh Lohumi | AI Engineer, Solution Architect & Chatbot Developer",
    description:
      "Premium portfolio for Mukesh Lohumi, focused on enterprise AI systems, LLM applications, chatbot platforms, and scalable backend delivery.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
