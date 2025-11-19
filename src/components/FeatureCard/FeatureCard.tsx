import {
  FeatureElStyle,
  LabelStyle,
  LeftSideStyle,
  RightSideStyle,
  TitleStyle,
} from "./FeatureCard.styles";

const FeatureCard = ({ feature }: { feature: FeatureType }) => {
  return (
    <FeatureElStyle>
      <LeftSideStyle>
        <LabelStyle>{feature.number}</LabelStyle>
      </LeftSideStyle>
      <RightSideStyle>
        <TitleStyle>
          <LabelStyle>{feature.number}</LabelStyle>
          <h3>{feature.title}</h3>
        </TitleStyle>
        <p>{feature.description}</p>
      </RightSideStyle>
    </FeatureElStyle>
  );
};

export default FeatureCard;

type FeatureType = {
  number: string;
  title: string;
  description: string;
};
