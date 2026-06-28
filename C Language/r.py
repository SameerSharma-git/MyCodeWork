import requests
from bs4 import BeautifulSoup

def print_secret_message(url):
    try:
        # Fetch The URL
        response = requests.get(url)
        response.raise_for_status()
        
        # Parses the content using html.parser
        soup = BeautifulSoup(response.text, 'html.parser')
        table = soup.find('table')
        rows = table.find_all('tr')
        
        # Array to store data from the table
        data = []
        
        # We have skipped the first element of row since it is the header
        for row in rows[1:]:
            cols = row.find_all('td')

            # From the given format of the table, there must be exactly 3 columns
            if len(cols) == 3:
                x = int(cols[0].get_text().strip())
                char = cols[1].get_text().strip()
                y = int(cols[2].get_text().strip())
                data.append((x, y, char))

        # If there is no data, abort!
        if not data:
            print("No data found.")
            return

        # Determining the maximum values of x and y coordinates
        max_x = max(point[0] for point in data)
        max_y = max(point[1] for point in data)

        # Creates a grid
        grid = [[' ' for _ in range(max_x + 1)] for _ in range(max_y + 1)]
        
        # Fills appropriate character at their specified coordinate in the grid
        for x, y, char in data:
            grid[y][x] = char

        # Assuming that (0, 0) is at the bottom left, we will start printing from the maximum value of y
        for r in range(max_y, -1, -1):
            print("".join(grid[r]))

    except Exception as e:
        print(f"An error occurred: {e}")

url = "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub"
print_secret_message(url)