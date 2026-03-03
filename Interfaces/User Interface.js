let SessionUsername
let announcements = []
let IssueUser = null
let timer = null
let Pics = []

//-------------------------------------- Έλεγχος πρόσβασης -------------------------------------------

fetch("/me", {credentials: "include"})
.then(response => {
        if (response.status === 401)
        {
            console.log("fgdfg")
            window.location.href = "login.html"
            return null
        }
        return response.json()
})
.then(Info => {
    if (!Info) return 
    IssueUser = Info.username;
    SessionUsername = Info.username
    document.getElementById("Welcoming").innerText = "Welcome Back " + SessionUsername
})

//-------------------------------------- Λειτουργία ανάρτησης φωτογραφιών -------------------------------------------

window.addEventListener("load",()=>
{
    const input = document.getElementById("Upload");
    const Filewrapper = document.getElementById("Filewrapper");

    input.addEventListener("change", (e)=>
    {

        let fileName = e.target.files[0].name;
        let filetype = e.target.value.split(".").pop();

        for (const file of e.target.files)
        {
            Pics.push(file);
            fileshow(fileName, filetype);
        }

        document.getElementById("Upload").value = ""
    })

    const fileshow = (fileName, filetype)=>
    {
        const Showfilebox = document.createElement("div");
        Showfilebox.classList.add("Showfilebox");

        const leftElem = document.createElement("div");
        leftElem.classList.add("Left");

        const fileTitle = document.createElement("File");
        fileTitle.innerHTML = fileName;

        leftElem.append(fileTitle);

        const rightElem = document.createElement("div");
        rightElem.classList.add("Right");

        crossElem = document.createElement("Delete");
        crossElem.innerHTML = "&#215;"

        rightElem.append(crossElem);


        Showfilebox.append(leftElem);
        Showfilebox.append(rightElem);

        Filewrapper.append(Showfilebox);

        crossElem.addEventListener ("click", ()=>
        {
            console.log(Pics)
            Filewrapper.removeChild(Showfilebox);

            Pics = Pics.filter(file => file.name !== fileName)
            console.log(Pics)
        })
    }
})

//--------------------------------------Ανάκτηση ανακοινώσεων-------------------------------------------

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

//------------------------------------- Ανάρτηση προβλήματος ------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("SubIss").addEventListener("click", async function(event)
    {
        event.preventDefault();

        const IssueCat = document.getElementById("Category").value;
        const IssueTitle = document.getElementById("title").value;
        const IssueContent = document.getElementById("IssueTextField").value;

        const Filewrapper = document.getElementById("Filewrapper");

        const formData = new FormData();
        formData.append("IssUser", IssueUser);
        formData.append("IssCategory", IssueCat);
        formData.append("IssTitle", IssueTitle);
        formData.append("IssContent", IssueContent);

        Pics.forEach(file =>
        {
            formData.append("IssPictures",file)
        })
        

        for (const [key, value] of formData.entries()) {
        console.log(key, value);
        }

        try
        {
            const response = await fetch("/api/Issue_Submission", {
                method: "POST",
                body: formData
            });

            const result = await response.json();
            console.log(result);

            if (response.ok)
            {
                document.getElementById("Category").value = ""
                document.getElementById("title").value = ""
                document.getElementById("IssueTextField").value = ""
                document.getElementById("Upload").value = ""
                
                Filewrapper.innerHTML = ""

                OpenMessage("Issue submitted successfully", "ok")
            }
            else
            {
                OpenMessage("Failed to submit issue", "nok")
            }


        }
        catch
        {
            OpenMessage("Failed to submit issue", "nok")
        }
        
    })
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
//-------------------------------------- Log out λειτουργία -------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("LogOut").addEventListener("click",async function(event)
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
    })

})