let timer = null
//--------------------------------------Ανακτηση Χωρα/Πολη---------------------------------------------------

const countryText = document.getElementById('country');
const countrySelect = document.getElementById('country_select');
const editCountryBtn = document.getElementById('edit_country_btn');

const cityText = document.getElementById('city');
const citySelect = document.getElementById('city_select');
const editCityBtn = document.getElementById('edit_city_btn');

fetch('https://countriesnow.space/api/v0.1/countries')
.then(response => response.json())
.then(data => {
    if (!data.error) 
    {
        const sortedCountries = data.data.sort((a, b) => a.country.localeCompare(b.country));
        countrySelect.innerHTML = '<option value="">Select country</option>';
        
        sortedCountries.forEach(country => {
            const option = document.createElement('option');
            option.value = country.country;
            option.text = country.country;
            countrySelect.appendChild(option);
        });
    }
})
.catch(error => console.error('Error', error));

function toggleEditMode(textElement, selectElement)
{
    if (selectElement.classList.contains('hidden')) 
    {
        textElement.classList.add('hidden');
        selectElement.classList.remove('hidden');
        selectElement.focus();
        selectElement.value = textElement.innerText; 
    } else 
    {
        textElement.classList.remove('hidden');
        selectElement.classList.add('hidden');
    }
}

editCountryBtn.addEventListener('click', () => toggleEditMode(countryText, countrySelect));
editCityBtn.addEventListener('click', () => toggleEditMode(cityText, citySelect));

countrySelect.addEventListener('blur', () => {
        if(!countrySelect.classList.contains('hidden')) toggleEditMode(countryText, countrySelect);
});

citySelect.addEventListener('blur', () => {
        if(!citySelect.classList.contains('hidden')) toggleEditMode(cityText, citySelect);
});

countrySelect.addEventListener('change', function() 
{
    const selectedCountry = this.value;

    countryText.innerText = selectedCountry;

    toggleEditMode(countryText, countrySelect);

    citySelect.innerHTML = '<option value="">Loading cities...</option>';
    cityText.innerText = "Select a city"; 
    citySelect.disabled = true;

    if (selectedCountry) 
    {
        fetch('https://countriesnow.space/api/v0.1/countries/cities', 
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ country: selectedCountry })
        })
        .then(response => response.json())
        .then(data => {
            if (!data.error) {
                citySelect.disabled = false;
                citySelect.innerHTML = '<option value="">Select city</option>';
                data.data.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    option.text = city;
                    citySelect.appendChild(option);
                });
            }
        })
        .catch(error => console.error('Error', error));
    }
});

citySelect.addEventListener('change', function() 
{
    cityText.innerText = this.value;
    toggleEditMode(cityText, citySelect);
});

//--------------------------------------Επεξεργασια Στοιχειων/Ελεγχος Αδειων---------------------------------------------------

const editIcons = document.querySelectorAll('.edit_icon');

editIcons.forEach(icon => {
    icon.addEventListener('click', function() 
    {
        if (this.id === 'edit_country_btn' || this.id === 'edit_city_btn') 
        {
            return; 
        }

        const infoEdit = this.previousElementSibling;
        
        if (infoEdit) 
        {
            infoEdit.contentEditable = "true";
            infoEdit.focus(); 
        }
    });
});

const fields = document.querySelectorAll('.personal_info');

fields.forEach(field => 
{
    field.addEventListener('blur', function() 
    {
        this.contentEditable = "false";
        this.innerText = this.innerText;
    });
    
    field.addEventListener('focus', function() 
    {
        this.style.border = "none";
    });
});


const save = document.getElementById("save");
const email = document.getElementById("email");
const form = document.querySelector('form');

save.addEventListener("click", async function(event) 
{
    event.preventDefault();
    let hasError = false;
    const allTextFields = document.querySelectorAll('.personal_info');
    
    for (let field of allTextFields) 
    {
        if (field.id === 'country' || field.id === 'city') 
        {
            continue;
        }

        if (field.innerText.trim() === "") 
        {
            field.style.border = "2px solid red";
            hasError = true;
        } else {
            field.style.border = "none";
        }
    }

    if (hasError) 
    {
        alert("Please fill in all empty fields!");
        return;
    }

    const user_email = email.innerText.trim();
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email_pattern.test(user_email)) 
    {
        alert("Please insert a valid email!");
        email.style.border = "2px solid red";
        return;
    } 
    else 
    {
        email.style.border = "none";
    }

    if (countrySelect.value === "" && countryText.innerText.includes("Select")) 
    {
        alert("Please select a Country!");
        return;
    }

    if (!citySelect.disabled && citySelect.value === " " && cityText.innerText.includes("Select")) 
    {
        alert("Please select a City!");
        return;
    }

    const urlParam = new URLSearchParams(window.location.search);
    const userId = urlParam.get('id');
    if (!userId) { alert("Error: User not found!"); return; }

    const userData = 
    {
        name: document.getElementById("name").innerText,
        surname: document.getElementById("surname").innerText,
        email: document.getElementById("email").innerText,
        username: document.getElementById("username").innerText,
        password: document.getElementById("password").innerText,
        country: document.getElementById("country").innerText,
        city: document.getElementById("city").innerText,
        address: document.getElementById("address").innerText,
        role: document.getElementById("role").value
    };

    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/edit_user/update/${userId}`, 
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (response.ok) 
        {
            OpenMessage("User updated successfully!", "ok")
        } 
        else 
        {
            //const errorData = await response.json();
            //alert("Error updating: " + errorData.detail);
            OpenMessage("Failed to update", "nok")
        }
    } 
    catch (error) 
    {
        OpenMessage("Internal error", "nok")
    } 
});

//---------------------------------Παραθυράκι ειδοποίησης--------------------------------------
function OpenMessage(message, type)
{
    const mess = document.getElementById("message")
    const txt = document.getElementById("txt")
    const bar = document.getElementById("bar")

    if(type === "ok")
    {
        mess.style.backgroundColor = "rgb(228, 255, 232)" 
        mess.style.borderColor = "rgb(120, 218, 136) " 
        mess.style.color = "rgb(0, 122, 49)"

        bar.style.backgroundColor = "rgb(69, 226, 90)"
    }
    else if (type === "nok")
    {
        mess.style.backgroundColor = "rgb(255, 228, 239)" 
        mess.style.borderColor = "rgb(218, 120, 120) " 
        mess.style.color = "rgb(122, 0, 0)" 

        bar.style.backgroundColor = "rgb(226, 69, 69)"
    }
    
    if( timer !== null)
    {
        clearTimeout(timer);
    }
   
    mess.style.display = "flex"
    mess.style.flexDirection = "column"

    txt.textContent = message
    txt.style.textAlign = "center"

    bar.style.transition = "none"
    bar.style.width = "100%"

    void bar.offsetWidth;

    bar.style.transition = "width 8s linear"
    bar.style.width = "0%"
    
    timer = setTimeout(()=>{mess.style.display = "none"},8000)

}

document.addEventListener("DOMContentLoaded", async function() 
{
    document.getElementById("cross").addEventListener("click", async function(event)
    {
        document.getElementById("message").style.display = "none"
    })
})


//--------------------------------------Εμφάνιση στοιχείων χρήστη---------------------------------------------------

document.addEventListener("DOMContentLoaded", async function() 
{
    const urlParam = new URLSearchParams(window.location.search);
    const userId = urlParam.get('id');

    if (!userId) 
    {
        alert("User not found!");
        return;
    }


    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/edit_user/${userId}`);
        
        if (!response.ok) 
        {
            throw new Error("User not found");
        }

        const user = await response.json();

        document.getElementById("name").innerText = user.name; 
        document.getElementById("surname").innerText = user.surname;
        document.getElementById("country").innerText = user.country; 
        document.getElementById("city").innerText = user.city; 
        document.getElementById("address").innerText = user.address; 
        document.getElementById("email").innerText = user.email;
        document.getElementById("username").innerText = user.username;
        document.getElementById("password").innerText = user.password; 

        const role = document.getElementById("role");
        if(user.role) 
        {
            role.value = user.role; 
        }  

    } 
    catch (error) 
    {
        console.error("Error:", error);
        alert("Failed to load user.");
    }
});

//--------------------------------------Διαγραφή χρήστη---------------------------------------------------


document.addEventListener("DOMContentLoaded", async function() 
{
    const delete_user = document.getElementById("delete");

    delete_user.addEventListener("click", async function(event) 
    {
        event.preventDefault();

        const urlParam = new URLSearchParams(window.location.search);
        const userId = urlParam.get('id');

        if (!userId) 
        {
            alert("User not found!");
            return;
        }

        try 
        {
            const response = await fetch(`http://127.0.0.1:8000/api/edit_user/delete/${userId}`, 
            {
                method: 'DELETE'
            });
            
            if (response.ok) 
            {
                alert("User deleted successfully!");
                window.location.href = "check_users.html"; 
            }
            else 
            {
                throw new Error("Failed to delete");
            }
        } 
        catch (error) 
        {
            alert("Failed to delete user.");
        }
    });
});


// ------------------Λειτουργίες τεχνικού------------------

document.addEventListener("DOMContentLoaded", async function() 
{
    try 
    {
        const meResponse = await fetch("http://127.0.0.1:8000/api/ProfileView/", { credentials: "include" });
        
        if (meResponse.ok) 
        {
            const me = await meResponse.json();
           
            if (me.role === 'technician') 
            {
                document.getElementById("save").style.display = "none";
                document.getElementById("delete").style.display = "none";
                const icons = document.querySelectorAll(".edit_icon");
                icons.forEach(icon => icon.style.display = "none");
                document.getElementById("role").disabled = true;
            }
        }
    } 
    catch (err) 
    {
        console.error("Auth check failed:", err);
    }
});  