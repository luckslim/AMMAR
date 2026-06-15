import { Container } from "./style";
import imagePrimary from "../../assets/primary.png"
import imageSecondary from "../../assets/secondary.png"

import { ArrowRightIcon, ButterflyIcon, FlowerIcon, HandHeartIcon, HandsPrayingIcon, HeartIcon } from "@phosphor-icons/react";
export function Body() {
    return (
        <>
            <Container>
                <div>
                    <span>A AMMAR – Associação de Moradores e Mães Atípicas é uma instituição dedicada ao acolhimento, apoio e fortalecimento de famílias que convivem com os desafios da deficiência e das necessidades especiais. Com um olhar humano e inclusivo, a associação atua como um importante centro de apoio para mães atípicas, oferecendo um espaço seguro para troca de experiências, orientação e desenvolvimento pessoal.
                        <nav>
                            AMMAR é um espaço de escuta.
                            <a href="">Saiba Mais <ArrowRightIcon /></a>
                        </nav>
                    </span>
                    <img src={imagePrimary} alt="" />
                </div>
                <div>
                    <img src={imageSecondary} alt="" />
                    <span>A AMMAR – Associação de Moradores e Mães Atípicas é uma instituição dedicada ao acolhimento, apoio e fortalecimento de famílias que convivem com os desafios da deficiência e das necessidades especiais. Com um olhar humano e inclusivo, a associação atua como um importante centro de apoio para mães atípicas, oferecendo um espaço seguro para troca de experiências, orientação e desenvolvimento pessoal.
                        <nav>
                            AMMAR é um espaço de escuta.
                            <a href="">Saiba Mais <ArrowRightIcon /></a>
                        </nav>
                    </span>
                    <span>
                        <a href="">Amor em ação <HeartIcon size={32} /></a>
                        <a href="">Inclusão com respeito <HandHeartIcon size={32} /></a>
                        <a href="">Empatia que acolhe <FlowerIcon size={32} /></a>
                        <a href="">Nenhuma mãe sozinha <ButterflyIcon size={32} /> </a>
                        <a href="">A força do acolhimento <HandsPrayingIcon size={32} /></a>
                    </span>
                </div>
            </Container>
        </>
    )
}