// push on git


//1- create
//2- read display
var nameInput = document.getElementById("name");
var phoneInput = document.getElementById("phone");
var mailInput = document.getElementById("mail");
var groupInput = document.getElementById("group");
var addressInput = document.getElementById("address");
var favorite = document.getElementById("favorite");
var searchInput = document.getElementById("searchInput");
var emergency = document.getElementById("emergency");
var saveContact = document.getElementById("saveContact");
var rowData = document.getElementById("rowData");
var updateBtn = document.getElementById("updateBtn");

var sessionTotal = 0;
var total = document.getElementById("total");




if (localStorage.getItem("totalContacts") !== null) {
    sessionTotal = parseInt(localStorage.getItem("totalContacts"), 10) || 0;
    if (total) total.textContent = sessionTotal;
}

var contactList;
var indexAfterUpdate;


if (localStorage.getItem("contacts") != null) {
    var contactList = JSON.parse(localStorage.getItem("contacts"));

//     contactList = [
//         {
//     "fullName": "Youstina",
//     "phoneNumber": "012646846843",
//     "mailAddress": "Hinkjnlkm",
//     "addressCity": "ajnldnksndaksm"
// }
// // ,
// // {
// //     "fullName": "Youstina",
// //     "phoneNumber": "012646846843",
// //     "mailAddress": "Hinkjnlkm",
// //     "addressCity": "ajnldnksndaksm"
// // }
// // ,
// // {
// //     "fullName": "Youstina",
// //     "phoneNumber": "012646846843",
// //     "mailAddress": "Hinkjnlkm",
// //     "addressCity": "ajnldnksndaksm"
// // }
// // ,
// // {
// //     "fullName": "Youstina",
// //     "phoneNumber": "012646846843",
// //     "mailAddress": "Hinkjnlkm",
// //     "addressCity": "ajnldnksndaksm"
// // }
//     ]
    // displayContacts();
} else {
    contactList = [];
}
displayContacts(contactList);


//add contact function

function addContact() {
    console.log("form values: ", nameInput, phoneInput, mailInput, addressInput);
    console.log("form check valid: ", validateForm(nameInput) ,
        validateForm(phoneInput) ,
        validateForm(mailInput) ,
        validateForm(addressInput));

    if (validateForm(nameInput) &&
        validateForm(phoneInput) &&
        validateForm(mailInput) &&
        validateForm(addressInput)) {
        var contacts = {
            fullName: nameInput.value,
            phoneNumber: phoneInput.value,
            mailAddress: mailInput.value,
            addressCity: addressInput.value,
        };

        contactList.push(contacts);
        localStorage.setItem("contacts", JSON.stringify(contactList));
        clearForm();
        displayContacts(contactList);

        // Increment session total and update UI
        sessionTotal += 1;
        localStorage.setItem("totalContacts", sessionTotal);
        if (total) {
            total.textContent = sessionTotal;
        }
        console.log("Session total contacts added:", sessionTotal);
    }

}

//clear form function
function clearForm() {
    nameInput.value = null;
    phoneInput.value = null;
    mailInput.value = null;
    addressInput.value = null;
    // productImageInput.value = null;
    groupInput.value = null;

}

//display contacts function
function displayContacts(array) {
    var cartona = "";
    for (var i = 0; i < array.length; i++) {
        cartona +=
            `
                        <div class="col-md-6">
                            <div class="card mb-4 rounded-4 shadow-sm">
                                <div class="card-body ">
                                    <div class="contact d-flex align-items-center">
                                        <div class="icon-card bg-blue rounded-4 py-3 px-4 me-3">
                                            <h4 class="fw-bold text-white fs-5 ">J</h4>
                                        </div>
                                        <div class="card-info pt-1">
                                            <h5 class="mb-0 fw-bold fs-6">${array[i].fullName}</h5>
                                            <div class="contact-details d-flex align-items-center mt-1">
                                                <div class="icon-contact bg-light-blue rounded-3 p-1 me-2">
                                                    <i class="fa-solid fa-phone fs-14 me-1 ms-1 text-blue"></i>
                                                </div>
                                                <p class="mb-0 text-muted fs-14">${array[i].phoneNumber}</p>
                                            </div>

                                        </div>
                                    </div>

                                    <div class="email-sec d-flex align-items-center mt-2">
                                        <div class="icon-email bg-light-purple rounded-3 p-1 me-2 mt-1">
                                            <i class="fa-solid fa-envelope fs-14 me-1 ms-1 text-purple"></i>
                                        </div>
                                        <p class="mb-0 text-muted fs-14 mt-1">${array[i].mailAddress}</p>
                                    </div>

                                    <div class="address-sec d-flex align-items-center mt-2">
                                        <div class="icon-email bg-light-green rounded-3 p-1 me-2 mt-1">
                                            <i class="fa-solid fa-location-dot fs-14 me-1 ms-1 text-green"></i>
                                        </div>
                                        <p class="mb-0 text-muted fs-14 mt-1">${array[i].addressCity}</p>
                                    </div>
                                    <div class="groub">
                                        <span class="badge bg-light-blue text-blue me-1 mt-2 p-2">Family</span>
                                    </div>

                                </div>
                                
                                <div class="quick-icons p-3 bg-light rounded-bottom-4 shadow-sm d-flex justify-content-between">
                                    <div class="phone-mail d-flex align-items-center">
                                        <div class="icon-contact bg-light-green rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-phone fs-14 me-1 ms-1 text-green"></i>
                                        </div>
                                        <div class="icon-contact bg-light-purple rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-envelope fs-14 me-1 ms-1 text-purple"></i>
                                        </div>
                                    </div>
                                    <div class="other-icons d-flex align-items-center">
                                        <div class="icon-contact bg-warning bg-opacity-10 rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-star fs-14 me-1 ms-1 text-warning"></i>
                                        </div>
                                        <div class="icon-contact bg-danger bg-opacity-10 rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-heart-pulse text-danger fs-14 me-1 ms-1"></i>
                                        </div>
                                      

                                        <div class="icon-contact bg-light rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-pen fs-14 me-1 ms-1 text-muted" onclick="setContactForUpdate(${i})" type="button" data-bs-toggle="modal" data-bs-target="#exampleModal"></i>
                                        </div>
                                        <div class="icon-contact bg-light rounded-3 p-1 me-2">
                                            <i class="fa-solid fa-trash fs-14 me-1 ms-1 text-muted" onclick="deleteContact(${i})"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    `;
    }
    console.log("form: ", contactList, rowData);
    console.log("cartona: ", cartona);
    rowData.innerHTML = cartona;
}


//delete contact function
function deleteContact(index) {


    //sweetalert-library
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {
            contactList.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contactList));
            displayContacts(contactList);
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            })
        };
    });
}


//search contact function
function search() {
    // console.log(searchInput.value);
    var searchResult = [];
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].fullName.toLowerCase().includes(searchInput.value.toLowerCase())) {
            searchResult.push(contactList[i]);
        }
    }
    displayContacts(searchResult);
}

//update contact function
function setContactForUpdate(index) {

    console.log("edit index: ", index);
    console.log("contactList: ", contactList);
    
    indexAfterUpdate = index;
    nameInput.value = contactList[index].fullName;
    phoneInput.value = contactList[index].phoneNumber;
    mailInput.value = contactList[index].mailAddress;
    addressInput.value = contactList[index].addressCity;

    console.log("after: ", nameInput.value);
    

    // productImageInput.value = contactList[index].image;
    updateBtn.classList.remove("d-none");
    saveContact.classList.add("d-none");
}

function updateProduct() {
    contactList[indexAfterUpdate].fullName = nameInput.value;
    contactList[indexAfterUpdate].phoneNumber = phoneInput.value;
    contactList[indexAfterUpdate].mailAddress = mailInput.value;
    contactList[indexAfterUpdate].addressCity = addressInput.value;

    displayContacts(contactList);
    localStorage.setItem("contacts", JSON.stringify(contactList));
    clearForm();
    updateBtn.classList.add("d-none");
    saveContact.classList.remove("d-none");
}



//dynamic validation function
function validateForm(element) {
    console.log("element: ", element);

    // console.log(element.id);
    var regex = {
        name: /^[A-Z][a-z]{3,15}$/,
        phone:/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
        mail: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
        address: /^.{10,100}$/,
        // productImage: /\.(jpg|jpeg|png|gif)$/
    }
    // console.log("REGEX:", regex[element.id]);


    if (regex[element.id].test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.add("d-none");
        return true;
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        element.nextElementSibling.classList.remove("d-none");
        return false;
    }

}
