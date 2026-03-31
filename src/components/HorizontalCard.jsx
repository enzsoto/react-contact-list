import { Link } from "react-router-dom";
import useGlobalReducer from "../context/contact/ContactContextProvider";

export const HorinzontalCard = () => {
  const { contact, removeContact } = useGlobalReducer();

  const handleDelete = (id) => {
    removeContact(id).catch(console.error);
  };

  return (
    <div className="row">
      <div className="col-12">
        {contact.contacts.map((item) => {
          return (
            <div className="card mb-3" key={item.id}>
              <div className="row no-gutters">
                <div className="col-3 col-md-3">
                  <img
                    src="https://api.dicebear.com/9.x/lorelei/svg?size=32"
                    alt="avatar"
                    className="card-img img-contact"
                  />
                </div>

                <div className="col-7 col-md-8">
                  <div className="card-body">
                    <div className="col-12">
                      <h5 className="card-title">{item.fullName}</h5>
                    </div>

                    <div className="col-12 d-flex flex-row pb-1">
                      <i className="fa-solid fa-location-dot"></i>
                      <h6 className="card-text ps-2">{item.address}</h6>
                    </div>

                    <div className="col-12 d-flex flex-row pb-1">
                      <i className="fa-solid fa-phone"></i>
                      <h6 className="card-text ps-2">{item.phone}</h6>
                    </div>

                    <div className="col-12 d-flex flex-row pb-1">
                      <i className="fa-solid fa-envelope"></i>
                      <h6 className="card-text ps-2">{item.email}</h6>
                    </div>
                  </div>
                </div>

                <div className="col-2 col-md-1">
                  <div className="card-body">
                    <div className="col-12 d-flex flex-row justify-content-between">
                      <Link to={`/contact/${item.id}`} className="text-dark p-0">
                        <i className="fa-solid fa-pen" role="button"></i>
                      </Link>
                      <i
                        className="fa-solid fa-trash-can"
                        role="button"
                        onClick={() => handleDelete(item.id)}
                      ></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
