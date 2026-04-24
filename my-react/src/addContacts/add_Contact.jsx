import { nanoid } from "nanoid";
import { use } from "react";
import { useState } from "react";


export default function Add_Contact() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [contacts, setContacts] = useState([]);
  const [find_contact,setFind_content] = useState("");


  return (
    <>
    <div className="addContact">
      <h4>Name</h4>
      <input
        type="text"
        name="name"
        title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
        value={name}
        onChange={() => {
          setName(event.target.value);
        }}
        required
      />

      <h4>Number</h4>
      <input
        type="tel"
        name="number"
        title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
        value={number}
        onChange={() => {
          setNumber(Number(event.target.value));
        }}
        required
      />
      <br />
      <button
        className="Add_Contact"
        onClick={() => { 
            if(name == "" ||number==""){
                return alert("Усі поля повинні бути заповненими")
            }
            else{
                setContacts([...contacts,{"id":contacts.length,"name":name, "number":number}]);
            }
        for(let i=0;i<contacts.length;i++){
            if(contacts[i].name==name){
                setContacts([contacts.pop()]);
                alert("У вашій контактній книжці вже є контакт з таким іменем");
            }
        }
          setName("");
          setNumber("");
        }}
      >
        Add contact
      </button>
    </div>

        {contacts.length>0 && (
     <div className="contact_List">
      <h3>Contacts</h3>
      <p>find by name</p>
            <input type="text" onChange={(e) => {
        setFind_content(e.target.value)
      }}/>

      <ul className="list">
        {contacts
          .filter(el => el.name.toLowerCase().includes(find_contact.toLowerCase()))
        .map((el) => 
          <li key={el.id}>
            {el.name}:{el.number}
            <button
             className="delete"
             onClick={()=>{
                let newArray = [];
                for(let i=0;i<contacts.length;i++){
                    if(contacts[i].id==el.id){
                        continue;
                    }
                    newArray = [...newArray, contacts[i]]
                }
                console.log(newArray);
                setContacts([...newArray]);
             }}
             >Delete</button>
          </li>
        )}
      </ul>
    </div>
        )}
    </>
  )
}
