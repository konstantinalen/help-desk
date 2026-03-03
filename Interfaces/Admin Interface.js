const tableBody = document.querySelector('#issuesTable tbody');
let announcements = [];
let SessionUsername
let role


fetch("/me", {credentials: "include"})
.then(response => {
        if (response.status === 401)
        {
            window.location.href = "login.html"
            return null
        }
        return response.json()
})
.then(Info => {
    if (!Info) return 
    SessionUsername = Info.username
    role = Info.role
    document.getElementById("Welcoming").innerText = "Welcome Back " + SessionUsername

    //If it's a technician
    if (Info.role !== 'admin') 
    {
        const createBtn = document.getElementById("create_announcement");
        const viewUserBtn = document.getElementById("view_user");
        const viewProfileBtn = document.getElementById("view_profile");
        if (createBtn) 
        {
            createBtn.style.display = "none";
            viewUserBtn.style.display = "none";
            viewProfileBtn.style.marginLeft = "auto";
        }

        const IssueField = document.getElementById("Iss")
        const Assignmnets = document.createElement("Assignments")
        Assignmnets.id = "Assi"
        Assignmnets.textContent = "Issues assigned to you: 0"

        IssueField.prepend(Assignmnets)

    }
    
})


//--------------------------------------Ανάκτηση ανακοινωσεων-------------------------------------------

document.addEventListener("DOMContentLoaded", async function() 
{
    try 
    {
        const response = await fetch("http://127.0.0.1:8000/api/Admin/announcements");
        
        if (!response.ok) 
        {
            throw new Error("Failed to fetch announcements");
        }

        announcements = await response.json();
        const annField = document.getElementById("announcements");

        if (announcements.length === 0) 
        {
            annField.innerHTML = "<text>No announcemets<text>";
            return;
        }

        announcements.forEach((announcement, i) => 
        {
            let images = "";

            if (announcement.Photos && announcement.Photos.length > 0) 
            {
                announcement.Photos.forEach(photoPath => 
                {
                    images += `<img src="http://127.0.0.1:8000/${photoPath}">`;
                });
            }

            const annCard = `
                    <div class="announcement_card" onclick="openAnnouncement(${i})">
                    <div class="photos_container" style="text-align: center;">
                        ${images}
                    </div>
                        
                        <div class="announcement_body">
                            <span class="ann_title">${announcement.Title}</span>
                            <span class="ann_desc">${announcement.Content}</span>
                        </div>
                    </div>
                `;
            annField.innerHTML += annCard;
        });

    } 
    catch (error) 
    {
        alert("Error:" + error);
    }
});


function openAnnouncement(index) 
{
    const ann = announcements[index];

    document.getElementById("fullAnnTitle").innerText = ann.Title;
    document.getElementById("fullAnnDesc").innerText = ann.Content;

    const imgContainer = document.getElementById("fullAnnImage");
    imgContainer.innerHTML = "";

    if (ann.Photos && ann.Photos.length > 0) 
    {
        const img = document.createElement("img");
        img.src = `http://127.0.0.1:8000/${ann.Photos}`;
        img.className = "img_full";
        imgContainer.appendChild(img);
    }

    document.getElementById("announcementFull").style.display = "block";
}

function closeAnnouncement() {
    document.getElementById("announcementFull").style.display = "none";
}

//--------------------------------------Ανάκτηση αιτημάτων-------------------------------------------

document.addEventListener("DOMContentLoaded", async function() 
{ 

    try 
    {
        console.log("Issues must show")
        const response = await fetch("http://127.0.0.1:8000/api/Admin/issues");
        
        if (!response.ok) 
        {
            //console.log("There was internal problem")
            throw new Error("Failed to fetch issues");
        }

        const issues = await response.json();
        const issues_tableBody = document.getElementById("issuesTable");

        if (issues.length === 0) 
        {
            //console.log("Empty")
            issues_tableBody.innerHTML = "<tr><td colspan='6'; style='text-align:center';>No issues</td></tr>";
            return;
        }

        let size = 0

        const Assignmnets = document.getElementById("Assi")
        let noAssignments = 0

        for(const issue of issues)
        {
            console.log(issue)
            //console.log(issue.technician,SessionUsername)
            if((issue.technician === SessionUsername) && (issue.state !== "Resolved"))
            {
                noAssignments ++
            }
            //console.log(noAssignments)
        }

        if (document.getElementById("Assi"))
        {
            Assignmnets.textContent = "Issues assigned to you: " + String(noAssignments)
        }

        while(size < issues.length)
        {
            size ++
   
            for(const issue of issues)
            {
        
                if(+issue.priority === size)
                {
                    
                    const row = `
                        <tr id="${size}">
                            <td>${issue.priority}</td>
                            <td>${issue.title}</td>
                            <td><button onclick="location.href = 'view_requestNEW.html?id=${issue.id}';">VIEW</button></td>
                            <td>${issue.state}</td>
                            <td>${issue.technician}</td>
                            <td>
                                <button id="Up_${issue.priority}" class="action-btn up-btn">∧</button>
                                <button id="Down_${issue.priority}" class="action-btn down-btn">∨</button>
                            </td>
                        </tr>
                    `;

                    issues_tableBody.innerHTML += row;

                    if(issue.technician === SessionUsername)
                    {
                        document.getElementById(`${size}`).style.backgroundColor = "#b9e0d8"
                    }
                }
            
            }

        }
        if (role !== "admin")
        {
            const priorityBtns = document.querySelectorAll(".action-btn");
            priorityBtns.forEach(btn => {
                btn.style.display = "none";
            });
        }
    } 
    catch (error) 
    {
        console.log("Error:" + error);
    }

});


//-------------------------------------- Αλλαγή προτεραιότητας --------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    document.addEventListener("click",async function(event)
    {
        
        const IssueId = event.target.id;

        if( IssueId.startsWith("Up") || IssueId.startsWith("Down"))
        {

            const [Go, priority] = IssueId.split("_");
            const row = event.target.closest("tr");

            console.log(Go + " " + priority)

            const formData = new FormData();

            formData.append("Go", Go);
            formData.append("priority", priority)

            try 
            {
                const response = await fetch('/api/Edit_issue/', 
                    { 
                        method: 'POST',
                        credentials: 'include',
                        body: formData
                    });

            } 
            catch (error) 
            {
                console.error("Error:", error);
            }

            console.log("Im here")
            if (Go === "Up")
            {
                MoveUp(row)
                console.log("Going Up")
            }
            else if (Go === "Down")
            {
                MoveDown(row)
                console.log("Going Down")
            }

        }
    })

    function MoveUp(curr)
    {
        const Upper = curr.previousElementSibling;

        const currUpButton = curr.querySelector(".action-btn up-btn")

        if(Upper)
        {
            curr.parentNode.insertBefore(curr, Upper);

            const currPR = curr.querySelector("td").textContent
            const UpperPR = Upper.querySelector("td").textContent
            
            const currUpButton = curr.querySelector(".action-btn.up-btn")
            const UpperUpButton = Upper.querySelector(".action-btn.up-btn")

            const currDownButton = curr.querySelector(".action-btn.down-btn");
            const UpperDownButton = Upper.querySelector(".action-btn.down-btn");

            curr.querySelector("td").textContent = UpperPR
            Upper.querySelector("td").textContent = currPR

            currUpButton.id = "Up_" + UpperPR
            UpperUpButton.id = "Up_" + currPR

            currDownButton.id = "Down_" + UpperPR
            UpperDownButton.id = "Down_" + currPR
        }
    }

    function MoveDown(curr)
    {
        const Lower = curr.nextElementSibling;

        if(Lower)
        {
            curr.parentNode.insertBefore(Lower, curr);

            const currPR = curr.querySelector("td").textContent
            const LowerPR = Lower.querySelector("td").textContent

            const currUpButton = curr.querySelector(".action-btn.up-btn")
            const LowerUpButton = Lower.querySelector(".action-btn.up-btn")

            const currDownButton = curr.querySelector(".action-btn.down-btn");
            const LowerDownButton = Lower.querySelector(".action-btn.down-btn");

            curr.querySelector("td").textContent = LowerPR
            Lower.querySelector("td").textContent = currPR

            currUpButton.id = "Up_" + LowerPR
            LowerUpButton.id = "Up_" + currPR

            currDownButton.id = "Down_" + LowerPR
            LowerDownButton.id = "Down_" + currPR
        }
    }

    

})

//--------------------------------------Ανάκτηση κατηγοριών -------------------------------------------

document.addEventListener("DOMContentLoaded", async function() 
{ 

    try 
    {
        //sconsole.log("Cats must show")
        const response = await fetch("http://127.0.0.1:8000/api/Admin/categories");
        
        if (!response.ok) 
        {
            console.log("There was internal problem")
            throw new Error("Failed to fetch categories");
        }

        const cats = await response.json();
        const cats_tableBody = document.getElementById("catTable");

        if (cats.length === 0) 
        {
            console.log("Empty")
            cats_tableBody.innerHTML = "<tr><td colspan='5'>No categories</td></tr>";
            return;
        }

        let size = 0

        while(size < cats.length)
        {
            size ++
            
            for(const cat of cats)
            {
                if(+cat.priority === size)
                {
                    
                    const row = `
                        <tr id="${size}"> 

                            <td>${cat.priority}</td>
                            <td>${cat.title}</td>
                            <td>
                                <button id="${cat.priority}_Up" class="action-btn up-btn">∧</button>
                                <button id="${cat.priority}_Down" class="action-btn down-btn">∨</button>
                            </td>     
                            
                        </tr>
                    `;

                    cats_tableBody.innerHTML += row;
                }
            
            }

        }
        if (role !== "admin")
        {
            const priorityBtns = document.querySelectorAll(".action-btn");
            priorityBtns.forEach(btn => {
                btn.style.display = "none";
            });
        }
    } 
    catch (error) 
    {
        console.log("Error:" + error);
    }

});

//-------------------------------------- Αλλαγή προτεραιότητας κατηγοριών --------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    document.addEventListener("click",async function(event)
    {
        
        const catId = event.target.id;
 
        if( catId.endsWith("Up") || catId.endsWith("Down"))
        {

            const [priority, Go] = catId.split("_");
            const row = event.target.closest("tr");

            console.log(priority + " " + Go)

            const formData = new FormData();

            formData.append("Go", Go);
            formData.append("priority", priority)

            try 
            {
                const response = await fetch('/api/Edit_category/', 
                    { 
                        method: 'POST',
                        credentials: 'include',
                        body: formData
                    });

            } 
            catch (error) 
            {
                console.error("Error:", error);
            }

            console.log("Im here")
            if (Go === "Up")
            {
                MoveUpCat(row)
                console.log("Going Up")
            }
            else if (Go === "Down")
            {
                MoveDownCat(row)
                console.log("Going Down")
            }

        }
    })

    function MoveUpCat(curr)
    {
        const Upper = curr.previousElementSibling;

        const currUpButton = curr.querySelector(".action-btn up-btn")

        if(Upper)
        {
            curr.parentNode.insertBefore(curr, Upper);

            const currPR = curr.querySelector("td").textContent
            const UpperPR = Upper.querySelector("td").textContent
            
            const currUpButton = curr.querySelector(".action-btn.up-btn")
            const UpperUpButton = Upper.querySelector(".action-btn.up-btn")

            const currDownButton = curr.querySelector(".action-btn.down-btn");
            const UpperDownButton = Upper.querySelector(".action-btn.down-btn");

            curr.querySelector("td").textContent = UpperPR
            Upper.querySelector("td").textContent = currPR

            currUpButton.id = UpperPR + "_Up"
            UpperUpButton.id = currPR + "_Up"

            currDownButton.id = UpperPR + "_Down"
            UpperDownButton.id = currPR + "_Down"
        }
    }

    function MoveDownCat(curr)
    {
        const Lower = curr.nextElementSibling;

        if(Lower)
        {
            curr.parentNode.insertBefore(Lower, curr);

            const currPR = curr.querySelector("td").textContent
            const LowerPR = Lower.querySelector("td").textContent

            const currUpButton = curr.querySelector(".action-btn.up-btn")
            const LowerUpButton = Lower.querySelector(".action-btn.up-btn")

            const currDownButton = curr.querySelector(".action-btn.down-btn");
            const LowerDownButton = Lower.querySelector(".action-btn.down-btn");

            curr.querySelector("td").textContent = LowerPR
            Lower.querySelector("td").textContent = currPR

            currUpButton.id = LowerPR + "_Up"
            LowerUpButton.id = currPR + "_Up"

            currDownButton.id = LowerPR + "_Down"
            LowerDownButton.id = currPR + "_Down"
        }
    }

})

//-------------------------------------- Log out λειτουργία -------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    document.addEventListener("click",async function(event)
    {
        if(event.target.id === "log_out")
        {
            
        event.preventDefault();

        try 
        {
        const response = await fetch('/api/logout/', 
            { 
                method: 'POST',
                credentials: 'include'
            });

            window.location.href = "login.html";
        } 
        catch (error) 
        {
            console.error("Error:", error);
        }

        }
    })

})
