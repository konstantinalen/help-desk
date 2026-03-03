//--------------------------------------Εμφάνιση αιτήματος χρήστη---------------------------------------------------


document.addEventListener("DOMContentLoaded", async function() 
{
    const urlParam = new URLSearchParams(window.location.search);
    const requestId = urlParam.get('id');

    try 
    {
        const response1 = await fetch("http://127.0.0.1:8000/api/view_requestNEW/technicians/all");
        const technicians = await response1.json();
        
        const select = document.getElementById("technician");
        
        select.innerHTML = '<option value="" selected hidden>Select a Technician</option>';

        technicians.forEach(tech => 
        {
            const option = document.createElement("option");
            option.value = tech.username; 
            option.innerText = `${tech.name} ${tech.surname}`;
            
            select.appendChild(option);
        });

    } 
    catch (error) 
    {
        alert("Failed to load technicians:", error);
    }

    if (!requestId) 
    {
        alert("Request not found!");
        return;
    }


    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/view_requestNEW/${requestId}`);
        
        if (!response.ok) 
        {
            throw new Error("Request not found");
        }

        const request = await response.json();

        document.getElementById("from").innerText = request.fromUser; 
        document.getElementById("title").innerText = request.title; 
        document.getElementById("IssueField").value = request.content;
        document.getElementById("category").innerText = request.category;
        document.getElementById("technician").value = request.technician; 
        document.getElementById("CommentField").value = request.comments || ""; 
        document.getElementById("state").value = request.state;

        const photoContainer = document.querySelector("PhotoLinks"); 
        photoContainer.innerHTML = "";

        if (request.photos && request.photos.length > 0) 
        {
            request.photos.forEach(photoPath => 
            {
                const imgLink = document.createElement("a");
                imgLink.href = `http://127.0.0.1:8000/${photoPath}`;
                imgLink.target = "_blank"; 
                imgLink.innerHTML = `<linkk>${photoPath.split('/').pop()}</linkk>`; 
                
                photoContainer.appendChild(imgLink);
            });
        } 
        else 
        {
            photoContainer.innerHTML = "<text>No images attached</text>";
        }
    } 
    catch (error) 
    {
        alert("Failed to load request.");
    }
});


//--------------------------------------Ανάθεση σε τεχνικό---------------------------------------------------


document.getElementById("techSubmit").addEventListener("click", async function() 
{
    const urlParam = new URLSearchParams(window.location.search);
    const requestId = urlParam.get('id');
    const selectedTechnician = document.getElementById("technician").value;

    if (!requestId) 
    {
        alert("Request ID not found.");
        return;
    }

    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/view_requestNEW/update_technician/${requestId}`, 
        {
            method: 'PUT', 
            headers: 
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                technician_username: selectedTechnician 
            })
        });

        if (response.ok) 
        {
            alert("Technician updated successfully!");
            location.reload(); 
        } 
        else 
        {
            alert("Failed to update technician.");
        }

    } 
    catch (error) 
    {
        alert("Error updating technician:", error);
    }
});

//--------------------------------------Επεξεργασία κατάστασης---------------------------------------------------

document.getElementById("state").addEventListener("change", async function() 
{
    const urlParam = new URLSearchParams(window.location.search);
    const requestId = urlParam.get('id');
    const selectedState = this.value;

    if (!requestId) 
    {
        alert("Request ID not found.");
        return;
    }

    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/view_requestNEW/update_state/${requestId}`, 
        {
            method: 'PUT', 
            headers: 
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                state: selectedState
            })
        });

        if (response.ok) 
        {
            location.reload(); 
        } 
        else 
        {
            alert("Failed to update state.");
        }

    } 
    catch (error) 
    {
        alert("Error updating state:", error);
    }
});

//--------------------------------------Αποθήκευση σχολίου---------------------------------------------------

document.getElementById("commentSubmit").addEventListener("click", async function() 
{
    
    const urlParam = new URLSearchParams(window.location.search);
    const requestId = urlParam.get('id');
    const commentText = document.getElementById("CommentField").value;

    if (!requestId) 
    {
        alert("Request ID not found.");
        return;
    }

    try 
    {
        const response = await fetch(`http://127.0.0.1:8000/api/view_requestNEW/update_comment/${requestId}`, 
        {
            method: 'PUT',
            headers: 
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                comment_text: commentText 
            })
        });

        if (response.ok) 
        {
            alert("Comment saved successfully!");
        } 
        else 
        {
            alert("Failed to save comment.");
        }

    } 
    catch (error) 
    {
        alert("Error saving comment:", error);
    }
});



//--------------------------------------Λειτουργίες ανάλογα με τον ρόλο---------------------------------------------------

let currentUserRole = "";

fetch("/api/view_requestNEW/me", {credentials: "include"}) 
.then(response => {
    if (response.status === 401) 
    {
        window.location.href = "login.html";
        return null;
    }
    return response.json();
})
.then(userInfo => {
    if (!userInfo) return;
    
    currentUserRole = userInfo.role; 
    
    applyPermissions(currentUserRole);
});


function applyPermissions(role) 
{
    if (role == 'user') 
    {
        const techSelect = document.getElementById("technician");
        const techBtn = document.getElementById("techSubmit");
        const commentSubmit = document.getElementById("commentSubmit");
        const state = document.getElementById("state");
        
        if (techSelect) techSelect.disabled = true; 
        if (techBtn) techBtn.style.display = "none";
        if (commentSubmit) commentSubmit.style.display = "none"; 
        state.style.display = "none"; 

        const commentField = document.getElementById("CommentField");
        const commentBtn = document.getElementById("commentSubmit"); 

        if (commentField) 
        {
            commentField.readOnly = true;
            commentField.placeholder = "Admin comments";
        }
        
        if (commentBtn) commentBtn.style.display = "none";

    }
}


// -------------------------------------------Κουμπί Back-------------------------------------------

document.getElementById("Back").addEventListener("click", async function(event)
{
    try 
    {
        if (currentUserRole === 'admin' || currentUserRole === 'technician') 
        {
            window.location.href = "Admin Interface.html";
        } 
        else 
        {
            window.location.href = "Issue History UI.html";
        }
        
    }
    catch (error)
    {
        alert("Error");
    }
})