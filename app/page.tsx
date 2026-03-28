import { PortfolioPage } from "@/components/portfolio/portfolio-page";
import { portfolioContent } from "@/lib/portfolio-content";

export default function Home() {
  return <PortfolioPage content={portfolioContent} />;
}
