document.addEventListener("DOMContentLoaded", async function() 
{
    const inProgress = document.getElementById("issuesInProgress");
    const resolved = document.getElementById("resolvedIssues");

    //--------------------------------------Εμφάνιση αιτημάτων σε εξέλιξη---------------------------------------------------

    try 
    {
        const response = await fetch("http://127.0.0.1:8000/api/Issue_History/inProgress");

        if (!response.ok) throw new Error("Error loading issues in progress");

        const issuesInProgress = await response.json();

        if (issuesInProgress.length === 0) 
        {
            inProgress.innerHTML = "<p>No issues in progress</p>";
        }
        else 
        {
            issuesInProgress.forEach(issue => 
            {
                const issueCard = document.createElement("Issue");
                
                issueCard.style.cursor = "pointer"; 
                issueCard.style.display = "flex";
                issueCard.style.justifyContent = "space-between";
                issueCard.innerHTML = `<b>${issue.title}</b> <span>${issue.state}</span>`;

                issueCard.addEventListener("click", () =>
                {
                    window.location.href = `view_requestNEW.html?id=${issue.id}`;
                });

                inProgress.appendChild(issueCard);
            });
        }
    }
    catch (error)
    {
        alert(error);
    }

    //--------------------------------------Εμφάνιση ολοκληρωμένων αιτημάτων---------------------------------------------------


    try 
    {
        const response1 = await fetch("http://127.0.0.1:8000/api/Issue_History/resolved");

        if (!response1.ok) throw new Error("Error loading resolved");

        const resolvedIssues = await response1.json();
        resolved.innerHTML = "";

        if (resolvedIssues.length === 0) 
        {
            resolved.innerHTML = "<p>No resolved issues</p>";
        } 
        else 
        {
            resolvedIssues.forEach(issue => 
            {
                const issueCard = document.createElement("Issue");
                
                issueCard.style.cursor = "pointer"; 
                issueCard.style.display = "flex";
                issueCard.style.justifyContent = "space-between";
                issueCard.innerHTML = `<b>${issue.title}</b> <span>${issue.state}</span>`;

                issueCard.addEventListener("click", () =>
                {
                    window.location.href = `view_requestNEW.html?id=${issue.id}`;
                });

                resolved.appendChild(issueCard);
            });
        }
    }
    catch (error)
    {
        alert(error);
    }

});