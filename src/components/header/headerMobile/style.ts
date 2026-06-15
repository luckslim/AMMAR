import styled from "styled-components";

export const ContainerGeneral = styled.div`
    display: none;
    @media screen and (max-width:780px){
        display: block;
    }
`;
export const Container = styled.div`
    position: absolute;
    top: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: auto;
    background-color: #6262624a;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;

    border-bottom-left-radius: 5rem ;
    border-bottom-right-radius: 5rem;
    padding: 1rem;

    img {
        width: 100px;
    }

`;
export const ContainerSlider = styled.div`

`;
export const Button = styled.button`
    font-weight: 800;
    border: 1px solid ${props => props.theme["slate-50"]};
    color: ${props => props.theme["slate-50"]};
    border-radius: 5px;
    background-color: transparent;
    align-items: center;
    justify-content: space-between;
    display: flex;
    gap: 5px;
    padding: 5px;
    height: fit-content;
`;

export const ContainerMenu = styled.div`
    height: auto;
    display: flex;
    flex-direction: row;
    gap: 1rem;
    span {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        flex: 1;
        border-left: 1px solid ${props => props.theme["slate-50"]};
        padding-left: 1rem;

        a {
            color: ${props => props.theme["slate-50"]};
            text-decoration: none;
            border-bottom: 1px solid ${props => props.theme["slate-500"]};
        }
    }
`;