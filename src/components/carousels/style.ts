import styled from "styled-components";
import { Carousel, Button } from "react-bootstrap";
export const StyledCarousel = styled(Carousel)`
   img{
      height: 100vh;
      width: 100%;
      object-fit: cover;
   }

`;
export const StyledCarouselCaption = styled(Carousel.Caption)`
   text-align: center;
   display: flex;
   flex-direction: column;
   align-items: center;
   a{
      margin:50px 0;
      color: ${props => props.theme['slate-100']};
   }
   h3{
      color: ${props => props.theme['slate-300']};
      font-weight: bold;
   }
`;
export const ButtonStyled = styled(Button)`
   
   
`;