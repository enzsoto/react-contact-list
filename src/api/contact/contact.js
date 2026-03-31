const API = "http://localhost:3001/contacts";
const headers = {
    "Content-Type": "application/json"
}

export const getContacts = (dispatch) => {
    return fetch(API, {
        method: "GET",
        headers: headers
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Error al obtener contactos");
            }
            return response.json();
        })
        .then((data) => {
            //console.log(data);
            dispatch({ type: 'GET_CONTACTS', payload: data });
        })
}

export const createContact = (contact, dispatch) => {
    return fetch(API, {
        method: "POST",
        body: JSON.stringify(contact),
        headers: headers
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Error al crear el contacto");
            }
            return response.json();
        }).then((data) => {
            //console.log(data);
            dispatch({ type: 'CREATE_CONTACT', payload: data });
        })
}

export const deleteContact = (id, dispatch) => {
    return fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: headers
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Error al eliminar el contacto");
            }

            dispatch({ type: 'DELETE_CONTACT', payload: id });
        });
}

export const updateContact = (id, actualizeContact, dispatch) => {
    return fetch(`${API}/${id}`, {
        method: "PUT",
        body: JSON.stringify(actualizeContact),
        headers: headers
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Error al actualizar el contacto");
            }
            return response.json();
        })
        .then((data) => {
            dispatch({ type: 'UPDATE_CONTACT', payload: data });
        })
}