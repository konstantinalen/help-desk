document.addEventListener("DOMContentLoaded", async function() 
{
    const PROFILE_URL = "http://127.0.0.1:8000/api/ProfileView/";

    try 
    {
        const response = await fetch(PROFILE_URL, 
        {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" }
        });

        if (response.status === 401) {
            alert("Please login first");
            window.location.href = "login.html";
            return;
        }

        const sessionInfo = await response.json();
        const userId = sessionInfo.id;

        const responseDetails = await fetch(`http://127.0.0.1:8000/api/view_user/${userId}`, 
        {
            method: "GET"
        });

        if (!responseDetails.ok) 
        {
            throw new Error("User details not found");
        }

        const fullUser = await responseDetails.json();

        document.getElementById("name").value = fullUser.name;
        document.getElementById("surname").value = fullUser.surname
        document.getElementById("country").value = fullUser.country;
        document.getElementById("city").value = fullUser.city;
        document.getElementById("address").value = fullUser.address;
        document.getElementById("email").value = fullUser.email;
        document.getElementById("username").value = fullUser.username;
        document.getElementById("username1").innerText = fullUser.username;
        document.getElementById("password").value = fullUser.password;

    } 
    catch (error)
    {
        alert("Error");
    }
});


// -------------------------------------------Κουμπί Back-------------------------------------------

document.getElementById("Back").addEventListener("click", async function(event)
{
    try 
    {
        const response = await fetch("http://127.0.0.1:8000/api/ProfileView/", {credentials: "include"});

        if (response.ok) 
        {
            const user = await response.json();
            if (user.role === 'admin' || user.role === 'technician') 
            {
                window.location.href = "Admin Interface.html";
            } 
            else 
            {
                window.location.href = "User Interface.html";
            }
        }
    }
    catch (error)
    {
        alert("Error");
    }
})