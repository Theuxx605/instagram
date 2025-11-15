import { useState } from "react";
import Card from "../card/index";
import FotoPost from "../fotopost/index";
import Fotop from "../fotoperfil/index";
import Legenda from "../legenda/index";
import Usuario from "../usuario/index";
import Botao from "../botão/index";
const Post = (props) => {
        const [qtdCurtidas, setqtdCurtidas] = useState(1);
    const [CurtidasTotal, setCurtidasTotal] = useState(props.curtidas);
    
      function aumentar() {
        const novaQtd = qtdCurtidas + 1;
        setqtdCurtidas(novaQtd);
        setCurtidasTotal(novaQtd * props.curtidas);
      }

  return (
    <Card>
      <Fotop fotop="https://sportbuzz.com.br/wp-content/uploads/2024/07/httpssportbuzz.com_.brmediauploadsgettyimages-1158922230-1-768x306.jpg" /> <Usuario nome="Gabriel Barbosa" />
      <FotoPost fotopost="https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=75,fit=pad,format=webp/uploads/2023/10/gabi-libertadores-2019-aspect-ratio-512-320.jpg" />
      <Legenda legenda="Um dia inesquecível" />
      <Botao aoClicar={aumentar}>❤</Botao>
      <p>Curtidas: {qtdCurtidas}</p>
    </Card>
  );
};

export default Post;