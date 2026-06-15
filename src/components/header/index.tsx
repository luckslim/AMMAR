import { Container, ContainerGeneral, ContainerSlider } from "./style";
import ammar from "../../assets/ammar.png"
import { Carousels } from "../carousels";
import { ArrowRightIcon, CoinsIcon, HandshakeIcon, HardHatIcon } from "@phosphor-icons/react";

export function Header() {
    return (
        <>
            <ContainerGeneral>
                <ContainerSlider>
                    <Carousels />
                </ContainerSlider>
                <Container>
                    <img src={ammar} alt="" />
                    <div>
                        <a href="">Contato <ArrowRightIcon size={22} /></a>
                        <a href="">Doações<CoinsIcon size={22} /></a>
                        <a href="">Projetos <HardHatIcon size={22} /></a>
                        <a href="">Parceria <HandshakeIcon size={22} /></a>
                    </div>
                </Container>
            </ContainerGeneral>
        </>
    )
}