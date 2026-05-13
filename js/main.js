// // Show Add Contact Modal
// function showAddContactModal() {
//     // Create modal overlay
//     const modalOverlay = document.createElement('div');
//     modalOverlay.id = 'addContactModalOverlay';
//     modalOverlay.style.position = 'fixed';
//     modalOverlay.style.top = 0;
//     modalOverlay.style.left = 0;
//     modalOverlay.style.width = '100vw';
//     modalOverlay.style.height = '100vh';
//     modalOverlay.style.background = 'rgba(0,0,0,0.4)';
//     modalOverlay.style.display = 'flex';
//     modalOverlay.style.alignItems = 'center';
//     modalOverlay.style.justifyContent = 'center';
//     modalOverlay.style.zIndex = 9999;


//     // modalOverlay.innerHTML = `
//     // // <div class="modal-content bg-white p-4 rounded-4 shadow-lg" style="width: 100%; max-width: 500px; position: relative; overflow-y: auto; max-height: 90vh;">
//     // //     <button id="closeAddContactModal" style="position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 1.5rem; color: #888; z-index: 2;">&times;</button>
//     // //     <h2 class="fw-bold mb-4 fs-5">Add New Contact</h2>
//     // //     <div class="d-flex flex-column align-items-center mb-3">
//     // //         <div class="bg-blue rounded-circle d-flex align-items-center justify-content-center" style="width: 100px; height: 100px;">
//     // //             <i class="fa-solid fa-user fs-1 text-white"></i>
//     // //         </div>
//     // //         <button class="btn btn-light mt-2 mb-3 fs-14"><i class="fa-solid fa-camera me-2"></i>Change Photo</button>
//     // //     </div>
//     // //     <form>
//     // //         <div class="mb-3">
//     // //             <label class="form-label fs-14">Full Name <span class="text-danger">*</span></label>
//     // //             <input id="name" type="text" class="form-control fs-14" placeholder="Enter full name" required>
//     // //         </div>
//     // //         <div class="mb-3">
//     // //             <label class="form-label fs-14">Phone Number <span class="text-danger">*</span></label>
//     // //             <input id="phone" type="text" class="form-control fs-14" placeholder="e.g., 01012345678" required>
//     // //         </div>
//     // //         <div class="mb-3">
//     // //             <label class="form-label fs-14">Email Address</label>
//     // //             <input id="mail" type="email" class="form-control fs-14" placeholder="name@example.com">
//     // //         </div>
//     // //         <div class="mb-3">
//     // //             <label class="form-label fs-14">Address</label>
//     // //             <input id="address" type="text" class="form-control fs-14" placeholder="Enter address">
//     // //         </div>
//     // //         <div class="mb-3">
//     // //             <label for="group " class="form-label fs-14">Group</label>
//     // //             <select class="form-select fs-14" id="group" name="group">
//     // //                 <option selected>Select a group</option>
//     // //                 <option value="family">Family</option>
//     // //                 <option value="friends">Friends</option>
//     // //                 <option value="work">Work</option>
//     // //             </select>
//     // //         </div>
//     // //         <div class="mb-3">
//     // //             <label for="notes" class="form-label fs-14">Notes</label>
//     // //             <textarea class="form-control fs-14" id="notes" name="notes" rows="3" placeholder="Add notes about this contact"></textarea>
//     // //         </div>
//     // //         <div class="mb-3 d-flex align-items-center gap-4">
//     // //             <div class="form-check d-flex align-items-center">
//     // //                 <input class="form-check-input" type="checkbox" id="favorite" name="favorite">
//     // //                 <label class="form-check-label ms-2 fs-14" for="favorite">
//     // //                     <i class="fa-solid fa-star text-warning fs-14"></i> Favorite
//     // //                 </label>
//     // //             </div>
//     // //             <div class="form-check d-flex align-items-center">
//     // //                 <input class="form-check-input" type="checkbox" id="emergency" name="emergency">
//     // //                 <label class="form-check-label ms-2 fs-14" for="emergency">
//     // //                     <i class="fa-solid fa-heart-pulse text-danger fs-14"></i> Emergency
//     // //                 </label>
//     // //             </div>
//     // //         </div>
//     // //         <div class="d-flex justify-content-between mt-4">
//     // //             <button type="reset" class="btn btn-light px-5 py-2 fs-14 fw-bold text-muted" id="cancel">Cancel</button>
//     // //             <button type="submit" class="btn btn-purple px-5 py-2 fs-14 fw-bold"><i class="fa-solid fa-check me-2" id="saveContact"></i>Save Contact</button>
//     // //         </div>
//     // //     </form>
//     // // </div>
//     // `;

//     document.body.appendChild(modalOverlay);

//     // Close modal on click X or outside
//     document.getElementById('closeAddContactModal').onclick = function () {
//         modalOverlay.remove();
//     };
//     modalOverlay.onclick = function (e) {
//         if (e.target === modalOverlay) modalOverlay.remove();
//     };
// }

// // Attach event to Add Contact button after DOM loads
// document.addEventListener('DOMContentLoaded', function () {
//     const addContactBtn = document.querySelector('.btn.btn-purple');
//     if (addContactBtn) {
//         addContactBtn.addEventListener('click', showAddContactModal);
//     }
// });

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
        // console.log(contactList);
        localStorage.setItem("contacts", JSON.stringify(contactList));
        clearForm();
        displayContacts(contactList);

    }

}

//clear form function
function clearForm() {
    nameInput.value = null;
    phoneInput.value = null;
    mailInput.value = null;
    addressInput.value = null;
    productImageInput.value = null;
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
                                            <i class="fa-solid fa-pen fs-14 me-1 ms-1 text-muted" onclick="setContactForUpdate(${i})"></i>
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
            productList.splice(index, 1);
            localStorage.setItem("products", JSON.stringify(productList));
            displayProducts(productList);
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
    indexAfterUpdate = index;
    nameInput.value = contactList[index].fullName;
    phoneInput.value = contactList[index].phoneNumber;
    mailInput.value = contactList[index].mailAddress;
    addressInput.value = contactList[index].addressCity;
    // productImageInput.value = contactList[index].image;
    // addBtn.classList.add("d-none");
    // saveBtn.classList.remove("d-none");
}

function updateProduct() {
    contactList[indexAfterUpdate].fullName = nameInput.value;
    contactList[indexAfterUpdate].phoneNumber = phoneInput.value;
    contactList[indexAfterUpdate].mailAddress = mailInput.value;
    contactList[indexAfterUpdate].addressCity = addressInput.value;

    displayContacts(contactList);
    localStorage.setItem("contacts", JSON.stringify(contactList));
    clearForm();
    // addBtn.classList.remove("d-none");
    // saveBtn.classList.add("d-none");
}



//dynamic validation function
function validateForm(element) {
    console.log("element: ", element);

    // console.log(element.id);
    var regex = {
        name: /^[A-Z][a-z]{3,8}$/,
        phone: /^\d+(\.\d{1,2})?$/,
        mail: /^[A-Z][a-z]{3,8}$/,
        address: /^.{10,100}$/,
        // productImage: /\.(jpg|jpeg|png|gif)$/
    }
    // console.log("REGEX:", regex[element.id]);


    if (regex[element.id].test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        // element.nextElementSibling.classList.add("d-none");
        return true;
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        // element.nextElementSibling.classList.remove("d-none");
        return false;
    }

}
