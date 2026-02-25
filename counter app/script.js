const count = document.querySelector('.count');
const minus = document.querySelector('.minus');
const plus = document.querySelector('.plus');
const changeBy = document.querySelector('.changeBy');
const resBtn = document.querySelector('.resBtn');

minus.addEventListener('click', () => {
    const countValue = parseInt (count.innerText)
      console.log('minus clicked')
      const changeByvalue = parseInt(changeBy.value)
      count.innerText = countValue - changeByvalue
      if (count.innerText === "0") {
          alert("Enter Your Number")
          return
      }

});


plus.addEventListener('click', () => {
      const countValue = parseInt (count.innerText)
      console.log('plus clicked')
      const changeByvalue = parseInt (changeBy.value)
    count.innerText = countValue + changeByvalue
    if(count.innerText === "0") {
      alert("Enter Your Number")
      return
    }
      

});

resBtn.addEventListener('click', () => {
      count.innerText = 0
});


