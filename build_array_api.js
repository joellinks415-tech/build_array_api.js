// Replace with the exact base URL shown in your browser's address bar (without /books or /loans at the end)
const BASE_URL = "//matthew-dean-brown.github.io/lifechoices_api/"; 
const TODAY = new Date("2026-12-01");

async function processLibraryData() {
  try {
    // Fetch data from the required endpoints
    const [booksRes, membersRes, loansRes] = await Promise.all([
      fetch(`${BASE_URL}/books`),
      fetch(`${BASE_URL}/members`),
      fetch(`${BASE_URL}/loans`)
    ]);

    const books = await booksRes.json();
    const members = await membersRes.json();
    const loans = await loansRes.json();

    // TODO 1: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
    const bookSummaries = [];
    books.forEach((book) => {
      bookSummaries.push({
        title: book.title,
        genre: book.genre
      });
    });
    console.log("1. Book Summaries:", bookSummaries);

    // TODO 2: Use map() to build an array of member full names
    const memberFullNames = members.map((member) => `${member.firstName} ${member.lastName}`);
    console.log("2. Member Full Names:", memberFullNames);

    // TODO 3: Build an array of all the genres, with no duplicates
    const uniqueGenres = [...new Set(books.map((book) => book.genre))];
    console.log("3. Unique Genres:", uniqueGenres);

    // TODO 4: Build an array of the books that are out of stock (available is 0)
    const outOfStockBooks = books.filter((book) => book.available === 0);
    console.log("4. Out of Stock Books:", outOfStockBooks);

    // TODO 5: Build an array of overdue loans: not yet returned and due before today
    const overdueLoans = loans.filter((loan) => {
      const isNotReturned = loan.returned === null;
      const dueDate = new Date(loan.due);
      return isNotReturned && dueDate < TODAY;
    });
    console.log("5. Overdue Loans:", overdueLoans);

    // TODO 6: Combine the members and loans to build an array of { name, totalLoans } objects
    const memberLoanCounts = members.map((member) => {
      // Converting both IDs to String ensures matching works whether the API stores them as numbers or strings
      const totalLoans = loans.filter((loan) => String(loan.memberId) === String(member.id)).length;
      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans: totalLoans
      };
    });
    console.log("6. Member Loan Counts:", memberLoanCounts);

    // BONUS TODO: Display one of your arrays as an HTML list on a web page
    displayAsHtmlList(memberLoanCounts);

  } catch (error) {
    console.error("Error fetching or processing library data:", error);
  }
}

// Bonus Helper Function (renders Member Loan Counts as an HTML list)
function displayAsHtmlList(items) {
  if (typeof document !== "undefined") {
    const listContainer = document.getElementById("output-list");
    if (listContainer) {
      listContainer.innerHTML = items
        .map((item) => `<li><strong>${item.name}</strong>: ${item.totalLoans} total loans</li>`)
        .join("");
    }
  }
}

processLibraryData();
  
