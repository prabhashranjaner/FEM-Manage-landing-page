import {
  ContentStyle,
  DetailStyle,
  ImageWrapperStyle,
  NameStyle,
  WrapperStyle,
} from "./ReviewCard.style";

const ReviewCard = ({ review }: { review: ReviewType }) => {
  return (
    <WrapperStyle>
      <ContentStyle>
        <ImageWrapperStyle>
          <img alt="avatar" src={`/images/avatar-${review.image}.png`} />
        </ImageWrapperStyle>
        <NameStyle>{review.name}</NameStyle>
        <DetailStyle>{review.detail}</DetailStyle>
      </ContentStyle>
    </WrapperStyle>
  );
};

export default ReviewCard;

type ReviewType = {
  name: string;
  detail: string;
  image: string;
};
