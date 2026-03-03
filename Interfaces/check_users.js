let timer = null

document.addEventListener("DOMContentLoaded", async function() 
{

    //--------------------------------------Ανάκτηση χρηστών που είναι σε αναμονή---------------------------------------------------

    try 
    {
        const response = await fetch("http://127.0.0.1:8000/api/check_user/requests");
        
        if (!response.ok) 
        {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        const tableBody = document.getElementById("users_request_table");

        if (users.length === 0) 
        {
            tableBody.innerHTML = "<tr><td colspan='4'>No user requests</td></tr>";
            return;
        }

        users.forEach(user => {
            const row = `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.surname}</td>
                    <td>${user.email}</td>
                    <td>
                        <button onclick="acceptUser(${user.id})" style="cursor: pointer;">Accept</button>
                        <button onclick="declineUser(${user.id})" style="cursor: pointer;">Decline</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

    } 
    catch (error) 
    {
        console.error("Error:", error);
    }

    try 
    {
        const meResponse = await fetch("http://127.0.0.1:8000/api/ProfileView/", { credentials: "include" });
        
        if (meResponse.ok) 
        {
            const me = await meResponse.json();
            
            if (me.role === 'technician') 
            {
                const requestsField = document.querySelector("UserRequestsField");
                
                if (requestsField) 
                {
                    requestsField.style.display = "none"; 
                }

                const createUserBtn = document.getElementById("create_user");
                
                if (createUserBtn) 
                {
                    createUserBtn.style.display = "none"; 
                }
            }
        }
    } 
    catch (err) 
    {
        console.error("Auth check failed:", err);
    }

});

document.addEventListener("DOMContentLoaded", async function() 
{

    //--------------------------------------Εμφάνιση όλων των χρηστών---------------------------------------------------

    try 
    {
        const response = await fetch("http://127.0.0.1:8000/api/check_user/all");
        
        if (!response.ok) 
        {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        const tableBody = document.getElementById("users_table");

        if (users.length === 0) 
        {
            tableBody.innerHTML = "<tr><td colspan='5'>No users</td></tr>";
            return;
        }

        users.forEach(user => {
            const row = `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.surname}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>
                        <button onclick="location.href='view_user.html?id=${user.id}'" style="cursor: pointer;" id="view">VIEW</button>
                        <button onclick="location.href='edit_user.html?id=${user.id}'" style="cursor: pointer;" id="edit">EDIT</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

    } 
    catch (error) 
    {
        alter("Error:", error);
    }
});

//--------------------------------------Έγκριση χρήστη---------------------------------------------------

async function acceptUser(userId) 
{
    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/check_user/accept/${userId}`, 
        {
            method: 'PUT'
        });

        if (response.ok) 
        {
            alert("User Accepted!");
            location.reload();
        } 
        else 
        {
            const data = await response.json();
            alert("Error: " + data.detail);
        }
    } 
    catch (error) 
    {
        alert("Error");
    }
}

//--------------------------------------Απόρριψη χρήστη---------------------------------------------------

async function declineUser(userId) 
{
    if(!confirm("Are you sure you want to delete this request?")) return;

    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/check_user/decline/${userId}`, 
        {
            method: 'DELETE'
        });

        if (response.ok) 
        {
            alert("User Declined!");
            location.reload();
        } 
        else
        {
            const data = await response.json();
            alert("Error: " + data.detail);
        }
    } 
    catch (error) 
    {
        alert("Error");
    }
}
