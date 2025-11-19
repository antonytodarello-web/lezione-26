import { Container, Row, Col, Carousel } from "react-bootstrap";
import PasteAsciutte from "../src/components/data/menù.json";

const Home = function () {
  return (
    <Container>
      <Row className="mt-3">
        <Col xs={12} md={8} lg={6}>
          <Carousel>
            {PasteAsciutte.map((Pasta) => {
              return (
                <Carousel.Item key={Pasta.id}>
                  <img src={Pasta.image} className="w-100" />
                  <Carousel.Caption>
                    <h3>{Pasta.name}</h3>
                    <p>{Pasta.description}</p>
                  </Carousel.Caption>
                </Carousel.Item>
              );
            })}
          </Carousel>
        </Col>
      </Row>
    </Container>
  );
};
export default Home;
