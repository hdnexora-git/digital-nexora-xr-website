import { SectionWrapper } from "../../hoc";
import { homeFaqs } from "../../constants/content";
import FaqList from "./FaqList";
import SectionIntro from "./SectionIntro";

const HomeFaq = () => (
  <>
    <SectionIntro eyebrow="FAQ" title="Questions Businesses Ask Us" />
    <FaqList faqs={homeFaqs} />
  </>
);

export default SectionWrapper(HomeFaq, "faq");
