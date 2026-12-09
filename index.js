
function calculateLoan(){
    // Grab values
    const loanAmountEl = document.getElementById('loan-amount').value;
    const interestRateEl = document.getElementById('interest-rate').value;
    const monthsToPayEl = document.getElementById('months-to-pay').value;

    // Calculate interest
    const interest = (loanAmountEl * (interestRateEl * 100)) / monthsToPayEl
    const monthlyPayment = (loanAmountEl / monthsToPayEl + interest).toFixed(2);

    // Show interest result
    const paymentEl = document.getElementById('payment');
    console.log(paymentEl);
    paymentEl.innerHTML = `Monthly Payment: ${monthlyPayment}`;
}

