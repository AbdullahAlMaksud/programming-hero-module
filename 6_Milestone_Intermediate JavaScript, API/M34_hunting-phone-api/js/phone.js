const loadPhone = async (searchText = '13', isShowAll) => {
    const res = await fetch(`https://openapi.programming-hero.com/api/phones?search=${searchText}`)
    const data = await res.json();
    const phones = data.data;
    // console.log(phones);
    displayPhone(phones, isShowAll);
}



const displayPhone = (phones, isShowAll) => {
    // console.log(phones);

    const phoneContainer = document.getElementById('phone-container');

    //Clear the pone Container Cards before adding new cards
    phoneContainer.textContent = '';

    // console.log(phones.length);

    //display show all button if there are more than 12 phones
    const showAllContainer = document.getElementById('show-all-container');
    if (phones.length > 12 && ! isShowAll) {
        showAllContainer.classList.remove('hidden')
    }
    else {
        showAllContainer.classList.add('hidden');
    }
    // console.log('isShowAll', isShowAll)
    //display only 12 phone if not show All
    if (!isShowAll) {
        phones = phones.slice(0, 12);
    }


    
    phones.forEach(phone => {
        // console.log(phone);
        //2 Creat a div
        const phoneCard = document.createElement('div');
        // 3. set InnerHTML
        phoneCard.classList = `card bg-base-100 shadow-xl`;
        phoneCard.innerHTML = `
    <figure><img src="${phone.image}" alt="iphone" class="pt-6" />
        </figure>
        <div class="card-body flex flex-col items-center">
        <h2 class="card-title">${phone.phone_name}</h2>
        <p class="text-center">If a dog chews shoes whose shoes does he choose?</p>
        <div class="card-actions justify-center">
        <button onclick="handleShowDetails('${phone.slug}')" class="btn btn-primary uppercase">
        Show Details</button>
        `;

        // Append CHild
        phoneContainer.appendChild(phoneCard);
    });

    //Hide Loading Spinner
    toggleLoadingSpinner(false);
}



const handleShowDetails = async (id) =>{
    const res = await fetch (`https://openapi.programming-hero.com/api/phone/${id}`);
    const data = await res.json();
    const phone = data.data
    showPhoneDetails(phone);

}
const showPhoneDetails = (phone) =>{
    console.log(phone);
    //Show the Modal
    const phoneName = document.getElementById('show-details-phone-name');
    phoneName.innerText = phone.name;
    
    const showDetailsContainer = document.getElementById('show-details-container');

    showDetailsContainer.innerHTML = `
        <img src="${phone.image}" />
        <p><span>Storage: </span>${phone?.mainFeatures?.storage}</p>
        <p><span>GPS: </span>${phone?.others?.GPS || 'No GPS'}</p>
    `
    show_details_modal.showModal()
}


//handle Search Buton
const handleSearch = (isShowAll) => {
    toggleLoadingSpinner(true);
    const searchField = document.getElementById('search-field');
    const searchText = searchField.value;
    loadPhone(searchText, isShowAll);
    console.log(searchText);
}



const toggleLoadingSpinner = (isLoading) => {
    const loadingSpinner = document.getElementById('loading-spiiner');
    if (isLoading) {
        loadingSpinner.classList.remove('hidden');
    }
    else {
        loadingSpinner.classList.add('hidden');
    }
}

// handle show all
const handleShowAll = () => {
    handleSearch(true);
}

//Handle Search Recap
// const searchHandler=()=>{
//     toggleLoadingSpinner(true);
//     const searchInput = document.getElementById('search-field-2');
//     searchText = searchInput.value;
//     console.log(searchText);
//     loadPhone(searchText);
// }
loadPhone();