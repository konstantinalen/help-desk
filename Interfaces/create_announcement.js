let timer = null

//--------------------------------------Μεταφορά ανακοίνωσης στην βάση---------------------------------------------------

document.getElementById("create_ann").addEventListener("click", async function() 
{
    const title = document.getElementById("title").value;
    const content = document.getElementById("announcement").value;
    const fileInput = document.getElementById("pictures");

    if (!title || !content) 
    {
        OpenMessage("Failed to post", "nok")
        return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("content", content);

    for (let i = 0; i < fileInput.files.length; i++) 
    {
        formData.append("files", fileInput.files[i]);
    }

    try 
    {
        const response = await fetch('http://127.0.0.1:8000/api/create_announcement/', 
        { 
            method: 'POST',
            body: formData 
        });

        const result = await response.json();

        if (response.ok) 
        {
            
            OpenMessage("Announcement has been successfully posted", "ok")

            document.getElementById("title").value = ""
            document.getElementById("announcement").value = ""
            document.getElementById("pictures").value = ""
        } 
        else 
        {
            OpenMessage("Failed to post", "nok")
        }
    } 
    catch (error) 
    {
        OpenMessage("Failed to post", "nok")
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

