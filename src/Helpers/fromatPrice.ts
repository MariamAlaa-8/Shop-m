export  function fromatCurrency(num:number) {
      return new Intl.NumberFormat('en-us',{

    style:'currency',
    currency:'EGp'


  }).format(num);
  }