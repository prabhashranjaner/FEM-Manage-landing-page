import { useState } from "react";
import data from "../../../data.json";
import {
  ContentStyle,
  DesktopSlideStyle,
  DotsStyle,
  DotStyle,
  MobileSlideStyle,
  SectionElStyle,
} from "./ReviewSection.styles";
import { ButtonSharedStyle, Heading2 } from "../../styles/shared";
import ReviewCard from "../../components/ReviewCard/ReviewCard";

const ReviewSection = () => {
  const reviewsArr = data.reviews;

  const [currentIndex, setCurrentIndex] = useState(0);
  return (
    <SectionElStyle>
      <Heading2>What they’ve said</Heading2>

      <ContentStyle>
        <MobileSlideStyle>
          <ReviewCard review={reviewsArr[currentIndex]} />
          <DotsStyle>
            <DotStyle
              onClick={() => setCurrentIndex(0)}
              className={currentIndex === 0 ? "active" : ""}
            />
            <DotStyle
              onClick={() => setCurrentIndex(1)}
              className={currentIndex === 1 ? "active" : ""}
            />
            <DotStyle
              onClick={() => setCurrentIndex(2)}
              className={currentIndex === 2 ? "active" : ""}
            />
            <DotStyle
              onClick={() => setCurrentIndex(3)}
              className={currentIndex === 3 ? "active" : ""}
            />
          </DotsStyle>
        </MobileSlideStyle>

        <DesktopSlideStyle>
          {reviewsArr.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </DesktopSlideStyle>
      </ContentStyle>

      <ButtonSharedStyle>Get Started</ButtonSharedStyle>
    </SectionElStyle>
  );
};

export default ReviewSection;
