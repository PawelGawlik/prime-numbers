const APP = {
    input: document.getElementsByTagName("input")[0],
    button: document.getElementsByTagName("button")[0],
    div: document.getElementsByTagName("div")[0],
    primeNumberArr: [],
    handleButtonClick() {
        this.button.addEventListener("click", this.primeNumbers.bind(this));
    },
    primeNumbers() {
        const value = this.inputValidation();
        if( value === "end" ){
            this.input.value = "0";
            this.deleteDiv();
            return;
        }
        const numberArr = [];
        for( let i = 2; i <= value; i++) {
               numberArr.push(i); 
        }
        this.primeNumberArr = numberArr.filter((param) => {
            for( let i = 2; i < param; i++ ){
                if( !(param % i) ){
                    return false;
                }
            }
            return true;
        })
        this.deleteDiv();
        this.createDiv(this.primeNumberArr.length);
    },
    createDiv(param) {
        if( param ) {
            this.primeNumberArr.forEach((param) => {
                const div = document.createElement("div");
                div.innerText = param;
                this.div.appendChild(div);
            })
        } else {
            const p = document.createElement("p");
            this.div.appendChild(p);
            p.innerText = "brak";
        }
    },
    deleteDiv() {
        if(this.div.children.length){
            const childArr = [...this.div.children]
            childArr.forEach((param) => {
                param.remove();
            })
        }

    },
    inputValidation() {
        let value = this.input.value;
        const reg = /[.,-]/;
        const testScore = reg.test(value);
        if( !testScore ){
            value = parseInt(value);
            if (value < 1000) {
                return value;
            } 
            alert("Za duża liczba naturalna!");
            return "end";
        }
        alert("Podana liczba nie jest liczbą naturalną!")
        return "end";
    }
}

APP.handleButtonClick()



