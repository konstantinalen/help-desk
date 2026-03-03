let timer = null

//--------------------------------------Ανακτηση Χωρα/Πολη---------------------------------------------------

const countrySelect = document.getElementById('country');
const citySelect = document.getElementById('city');

fetch('https://countriesnow.space/api/v0.1/countries')
.then(response => response.json())
.then(data => {
    if (!data.error) {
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

countrySelect.addEventListener('change', function() {
    const selectedCountry = this.value;
    
    citySelect.innerHTML = '<option value="">Select city</option>';
    citySelect.disabled = true;

    if (selectedCountry) {
        fetch('https://countriesnow.space/api/v0.1/countries/cities', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ country: selectedCountry })
        })
        .then(response => response.json())
        .then(data => {
            if (!data.error) {
                citySelect.disabled = false; 
                data.data.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    option.text = city;
                    citySelect.appendChild(option);
                });
            }
        })
        .catch(error => {
            console.error('Error', error);
        });
    }
});

//--------------------------------------Ελεγχος Email---------------------------------------------------

function CheckEmail() 
{
    const email = document.getElementById("email");
    const save = document.getElementById("signup");

    const user_email = email.value;
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (user_email === "") 
    {
        alert("Please insert your email");
    } 
    else if (!email_pattern.test(user_email)) 
    {
        alert("Please insert a valid email!");
        email.style.border = "2px solid red"; 
    } 
    else
    {
        email.style.border = "none";
    }
};


//--------------------------------------Σύνδεση με API---------------------------------------------------

document.getElementById("sign_up").addEventListener("submit", async function(event) 
{
    event.preventDefault();

    const userData = {
        name: document.getElementById("name").value,
        surname: document.getElementById("surname").value,
        country: document.getElementById("country").value,
        city: document.getElementById("city").value,
        address: document.getElementById("address").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    try 
    {
        const response = await fetch('/api/signup/', 
        { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (response.ok) 
        {
            OpenMessage("Sign Up request is sent to the admin. Please wait until approval", "ok")
    
            document.getElementById("name").value = ""
            document.getElementById("surname").value = ""
            document.getElementById("country").value = ""
            document.getElementById("city").value = ""
            document.getElementById("address").value = ""
            document.getElementById("email").value = ""
            document.getElementById("username").value = ""
            document.getElementById("password").value = ""
            //window.location.href = "login.html"; 
        } 
        else 
        {
            OpenMessage(result.detail, "nok")
        }
    } 
    catch (error) 
    {
        console.error("Error:", error);
    }
})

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