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
        const response = await fetch(`http://127.0.0.1:8000/api/view_user/${userId}`);
        
        if (!response.ok) 
        {
            throw new Error("User not found");
        }

        const user = await response.json();

        document.getElementById("role").innerText = user.role; 
        document.getElementById("name").innerText = user.name; 
        document.getElementById("name1").value = user.name;
        document.getElementById("surname").value = user.surname;
        document.getElementById("country").value = user.country; 
        document.getElementById("city").value = user.city; 
        document.getElementById("address").value = user.address; 
        document.getElementById("email").value = user.email;
        document.getElementById("username").value = user.username;
        document.getElementById("password").value = user.password;  

    } 
    catch (error) 
    {
        console.error("Error:", error);
        alert("Failed to load user.");
    }
});