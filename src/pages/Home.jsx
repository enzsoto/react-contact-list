import { Container } from "../components/Container.jsx";
import { HorinzontalCard } from "../components/HorizontalCard.jsx";

export const Home = () => {

  return (
    <Container>
      <div className="row">
        <div className="col-12">
          <h3 className="w-100 p-3 text-center">Contacts</h3>
        </div>
      </div>
      <HorinzontalCard/>
    </Container>
  );
};
