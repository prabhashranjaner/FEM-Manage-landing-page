import FeatureCard from "../../components/FeatureCard/FeatureCard";
import { Heading2 } from "../../styles/shared";
import {
  ContentStyle,
  HeaderStyle,
  SectionWrapperStyle,
} from "./FeatureSection.style";

import data from "../../../data.json";

const FeatureSection = () => {
  const features = data.features;
  return (
    <section>
      <SectionWrapperStyle>
        <HeaderStyle>
          <Heading2>What’s different about Manage?</Heading2>
          <p>
            {" "}
            Manage provides all the functionality your team needs, without the
            complexity. Our software is tailor-made for modern digital product
            teams.{" "}
          </p>
        </HeaderStyle>
        <ContentStyle>
          {features.map((feature) => (
            <FeatureCard key={feature.number} feature={feature} />
          ))}
        </ContentStyle>
      </SectionWrapperStyle>
    </section>
  );
};

export default FeatureSection;
