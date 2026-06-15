import { Button, Container, ContainerGeneral, ContainerMenu, ContainerSlider } from "./style";
import ammar from "../../../assets/ammar.png"
import { Carousels } from "../../carousels";
import { ArrowArcLeftIcon, ArrowRightIcon, CoinsIcon, HandshakeIcon, HardHatIcon, ListIcon } from "@phosphor-icons/react";
import { useState } from "react";

export function HeaderMobile() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <ContainerGeneral>

                <ContainerSlider>
                    <Carousels />
                </ContainerSlider>

                <Container>
                    {!isOpen && (

                        <img src={ammar} alt="AMMAR" />
                    )}

                    <ContainerMenu>
                        {!isOpen && (
                            <Button onClick={() => setIsOpen(!isOpen)}>
                                Menu
                                <ListIcon size={22} />
                            </Button>
                        )}
                        {isOpen && (


                            <Button onClick={() => setIsOpen(!isOpen)}>
                                voltar
                                <ArrowArcLeftIcon size={22} />
                            </Button>
                        )}

                        {isOpen && (
                            <>
                                <span>

                                    <a href="/contato">
                                        Contato <ArrowRightIcon size={22} />
                                    </a>

                                    <a href="/doacoes">
                                        Doações <CoinsIcon size={22} />
                                    </a>

                                    <a href="/projetos">
                                        Projetos <HardHatIcon size={22} />
                                    </a>

                                    <a href="/parcerias">
                                        Parcerias <HandshakeIcon size={22} />
                                    </a>
                                </span>
                            </>
                        )}
                    </ContainerMenu>

                </Container>
            </ContainerGeneral>
        </>
    );
}