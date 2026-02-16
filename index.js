let expenses=[];
        const STORAGE_KEY="expense_tracker_V1";
        let editingID=null;
        const form=document.getElementById("myForm");
        const expenseName=document.getElementById("expense-name");
        const expenseAmount=document.getElementById("expense-amount");
        const expenseCategory=document.getElementById("category");
        const expenseDate=document.getElementById("expense-date");
        const expenseRecords=document.getElementById("expenseRecords")
        const totalSection=document.getElementById("totalSection");
        const filterPartSection=document.getElementById("filterByCategory")

                function saveExpenses(){
            localStorage.setItem(STORAGE_KEY,JSON.stringify(expenses))
        }
        function loadExpenses(){
            try {
                const raw=localStorage.getItem(STORAGE_KEY);
                if(!raw)return
                expenses=JSON.parse(raw);
                if(!Array.isArray(expenses))expenses=[]
            } catch (error) {
                console.error("Error parsing the expenses array",error);
                
            }
        }

        function updateTotal(filtered){
            const total=filtered.reduce((sum,exp)=>sum+ exp.amount,0);
            totalSection.textContent=total.toFixed(2)
        }
        function renderExpenes(){
            expenseRecords.innerHTML="";
            let filtered=expenses;
            if(filterPartSection.value !=="All"){
                filtered=expenses.filter(exp=>exp.category== filterPartSection.value)
            }
            filtered.forEach(exp=>{
                const tr=document.createElement("tr");
                tr.innerHTML=`
                <td>${exp.name}</td>
                <td>${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.date}</td>
                <td>
                    <button class="editBtn">Edit</button>
                    <button class="delBtn">Delete</button>
                </td>
                `;

                tr.querySelector(".delBtn").addEventListener("click",()=>{
                    expenses=expenses.filter(e=>e.id !== exp.id);
                    saveExpenses()
                    renderExpenes()
                })
                tr.querySelector(".editBtn").addEventListener("click",()=>{
                    expenseName.value=exp.name;
                    expenseAmount.value=exp.amount;
                    expenseCategory.value=exp.category;
                    expenseDate.value=exp.date;
                    editingID=exp.id;

                });
                expenseRecords.appendChild(tr)
            })

            updateTotal(filtered)
        }

        form.addEventListener("submit",(e)=>{
            e.preventDefault();

            if(editingID){
                expenses=expenses.map(exp=>
                    exp.id ===editingID ? 
                    {
                        ...exp,
                        name:expenseName.value.trim(),
                        amount:parseFloat(expenseAmount.value),
                        category:expenseCategory.value,
                        date:expenseDate.value
                    }
                    :exp
                   

                )
                 editingID=null
            }
            else{
                 expenses.push({
            id: Date.now(),
            name: expenseName.value.trim(),
            amount: parseFloat(expenseAmount.value),
            category: expenseCategory.value,
            date: expenseDate.value
        });
            }
          
            form.reset()
            saveExpenses(),
            renderExpenes()
        })
        filterPartSection.addEventListener("change",renderExpenes)