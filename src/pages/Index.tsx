import TFWNavbar from "@/components/TFWNavbar";
import TFWHero from "@/components/TFWHero";
import TFWMarquee from "@/components/TFWMarquee";
import TFWStory from "@/components/TFWStory";
import TFWMenu from "@/components/TFWMenu";
import TFWAmbiance from "@/components/TFWAmbiance";
import TFWReviews from "@/components/TFWReviews";
import TFWContact from "@/components/TFWContact";
import TFWFooter from "@/components/TFWFooter";

const Index = () => (
  <div className="min-h-screen bg-background">
    <TFWNavbar />
    <TFWHero />
    <TFWMarquee />
    <TFWStory />
    <TFWMenu />
    <TFWAmbiance />
    <TFWReviews />
    <TFWContact />
    <TFWFooter />
  </div>
);

export default Index;
