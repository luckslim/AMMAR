import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel } from "react-bootstrap";
import backImgPrimary from '../../assets/carroussel/close-up-boy-having-fun-park.jpg'
import backImgSecondary from '../../assets/carroussel/view-diverse-adolescents-practicing-health-wellness-activities-themselves-their-community.jpg'
import backImgthird from '../../assets/carroussel/autism-day-awareness-collage-style-with-people.jpg'
import { ButtonStyled, StyledCarousel, StyledCarouselCaption } from './style';

export function Carousels() {
    return (
        <div>
            <StyledCarousel id="home" data-bs-theme="light">
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src={backImgPrimary}
                        alt="First slide"
                    />
                    <StyledCarouselCaption>
                        <h3>AMMAR: <br /> Grupo de Mães Atípicas é uma instituição dedicada ao acolhimento, apoio e fortalecimento de famílias que convivem com os desafios da atipicidade</h3>
                        <ButtonStyled href='#sobre' variant="outline-info">Ver Mais</ButtonStyled>
                    </StyledCarouselCaption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src={backImgSecondary}
                        alt="Second slide"
                    />
                    <StyledCarouselCaption>
                        <h3>AMMAR é uma rede de solidariedade – <br /> Por meio da troca de experiências e do apoio mútuo, a AMMAR oferece um espaço seguro onde mães encontram acolhimento</h3>
                        <ButtonStyled href='#sobre' variant="outline-info">Ver Mais</ButtonStyled>
                    </StyledCarouselCaption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                        className="d-block w-100"
                        src={backImgthird}
                        alt="Third slide"
                    />
                    <StyledCarouselCaption>
                        <h3>AMMAR: <br />incentiva a inclusão social e contribui para o desenvolvimento e bem-estar das famílias atendidas</h3>
                        <ButtonStyled href='#sobre' variant="outline-info">Ver Mais</ButtonStyled>
                    </StyledCarouselCaption>
                </Carousel.Item>
            </StyledCarousel>
        </div>



    );
}