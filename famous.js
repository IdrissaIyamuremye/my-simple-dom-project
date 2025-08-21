//variables 
let newQuote = document.querySelector("#new-quote");
let quoteText = document.querySelector(".quote");
let personText = document.querySelector(".person");
let currentIndex = 0;

const quotes = [
    {
    quote:'"Be yourself; everyone else is already takenI do the very best I know how - the very best I can; and I mean to keep on doing so until the end."',
    person:"Abraham Lincoln"
    },
    {
    quote:'"Be yourself; everyone else is already taken"',
    person:"Oscar Wilde"
    },
    {
    quote:'"I&#39m selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can&#39t handle me at my worst, then you sure as hell don&#39t deserve me at my best."',
    person:"Marilyn Monroe"
    },
    {
    quote:'"Two things are infinite: the universe and human stupidity; and I&#39m not sure about the universe."',
    person:"Albert Einstein"
    },
    {
    quote:'"A room without books is like a body without a soul."',
    person:"Marcus Tullius Cicero"
    },
    {
    quote:'"Be who you are and say what you feel, because those who mind don&#39;t matter, and those who matter don&#39;t mind."',
    person:"Bernard M. Baruch"
    },
    {
    quote:'"You know you&#39;re in love when you can&#39;t fall asleep because reality is finally better than your dreams."',
    person:"Dr. Seuss"
    },
    {
    quote:'"You only live once, but if you do it right, once is enough."',
    person:"Mae West"
    },
    {
    quote:'"If you want to know what a man&#39;s like, take a good look at how he treats his inferiors, not his equals."',
    person:"J.K. Rowling, Harry Potter and the Goblet of Fire"
    },
    {
    quote:'"I&#39;ve learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel."',
    person:"Maya Angelou"
    },
    {
    quote:'"Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that."',
    person:"Martin Luther King Jr., A Testament of Hope: The Essential Writings"
    },
]
newQuote.addEventListener("click", ()=>{
   /*  currentIndex++;
    console.log(currentIndex)
    if(currentIndex >= quotes.length)currentIndex = 0;
    const quoteEl= quotes[currentIndex].quote
    const personEl = quotes[currentIndex].person;
    quoteText.textContent = htmlDecode(quoteEl);
    personText.textContent = personEl; */
    let random = Math.floor(Math.random()*quotes.length)
    let {quote, person}  = quotes[random]
    quoteText.textContent = htmlDecode(quote);
    personText.textContent = person;
})
const htmlDecode =(str)=>{
    const texArea = document.createElement("textarea");
    texArea.innerHTML =str;
    return texArea.value

}