let timer = null

//--------------------------------------Σύνδεση με API---------------------------------------------------
document.getElementById("login").addEventListener("submit", async function(event) 
{
    event.preventDefault();

    const userData = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    try 
    {
        const response = await fetch('/api/login/', 
        { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (response.ok) 
        {

            if(result.role == "user")
            {
                window.location.href = "User Interface.html"; 
            }
            else
            {
                window.location.href = "Admin Interface.html"; 
            }
        } 
        else 
        {
            OpenMessage("Username or Password is wrong")
        }
    } 
    catch (error) 
    {
        console.error("Error:", error);
    }

})

//---------------------------------Παραθυράκι ειδοποίησης--------------------------------------
function OpenMessage(message)
{
    const mess = document.getElementById("message")
    const txt = document.getElementById("txt")
    const bar = document.getElementById("bar")
    
    if( timer !== null)
    {
        clearTimeout(timer);
    }
   
    mess.style.display = "flex"
    mess.style.flexDirection = "column"
    txt.textContent = message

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