# My Kitchen (آشپزخانه من) - Complete Project Architecture and Technical Explanation

## 1. Executive Summary

**My Kitchen (آشپزخانه من)** is a Persian, right-to-left recipe discovery and management web application. It is designed as a **single-page application (SPA)** where visitors can browse Iranian recipes, search and filter them, read detailed cooking instructions, adjust ingredient quantities, register or log in, save favorites, submit ratings and reviews, and access member or administrator dashboards.

The project is built primarily with:

- **React 18** for the component-based user interface
- **TypeScript** for static typing and safer development
- **Vite** as the development server and production bundler
- **React Router** for client-side routing
- **React Context API** for application-wide state management
- **localStorage** for browser-side persistence
- **Tailwind CSS** for utility-first styling
- **shadcn/ui and Radix UI** for reusable accessible interface primitives
- **Lucide React** for icons
- **Sonner and Radix Toast** for notifications
- **Vitest and Testing Library** for the test setup

The most important architectural fact is that this is currently a **frontend-only prototype**. There is no backend server, REST API, database server, token-based authentication service, or cloud storage integration. Features that resemble backend behavior are simulated in the browser with JavaScript, React state, hard-coded data, delays, and `localStorage`.

This makes the project suitable for demonstrating frontend architecture and user workflows, but it is not yet suitable for secure multi-user production use.

---

## 2. Project Purpose

The application addresses several common recipe-platform use cases:

1. Allow users to discover Persian food recipes.
2. Provide recipe details such as preparation time, cooking time, difficulty, servings, ingredients, steps, and cooking tips.
3. Let users search recipes by name or description.
4. Let users filter recipes by category.
5. Automatically scale ingredient amounts when the serving count changes.
6. Let authenticated users save favorite recipes.
7. Let authenticated users rate and review recipes.
8. Provide a personal dashboard.
9. Provide an administrator interface for managing recipes and users.
10. Present all content in a Persian, right-to-left user experience.

---

## 3. Architecture Classification

### Current architecture

The current project uses a **client-side monolithic SPA architecture**.

All major application responsibilities run inside the browser:

- Page rendering
- Routing
- Authentication simulation
- Authorization checks
- Recipe CRUD operations
- User CRUD operations
- Favorites management
- Review management
- Search and filtering
- Data persistence

### High-level architecture diagram

```mermaid
flowchart TB
    User[User in Web Browser]

    subgraph SPA[React Single-Page Application]
        Router[React Router]
        Pages[Page Components]
        Shared[Shared UI Components]
        Contexts[React Context Providers]
        Data[Static Recipe Seed Data]
        Storage[Browser localStorage]
    end

    User --> Router
    Router --> Pages
    Pages --> Shared
    Pages --> Contexts
    Shared --> Contexts
    Contexts --> Data
    Contexts <--> Storage
```

There is no request path from the browser to an application server because no server exists in the submitted project.

### What the architecture would normally look like in production

```mermaid
flowchart LR
    Browser[React Frontend]
    API[Backend REST or GraphQL API]
    Auth[Authentication Service]
    DB[(Relational Database)]
    Files[Image/Object Storage]

    Browser -->|HTTPS| API
    API --> Auth
    API --> DB
    API --> Files
```

The submitted project currently implements only the `Browser` portion and simulates the other layers locally.

---

## 4. Technology Stack

## 4.1 Core frontend technologies

| Technology | Purpose in the project |
|---|---|
| React 18 | Builds the user interface from reusable components |
| React DOM | Mounts the React component tree into the HTML document |
| TypeScript | Adds static types for recipes, users, reviews, props, and state |
| Vite | Runs the development server and creates the production build |
| SWC | Compiles React and TypeScript quickly through the Vite React SWC plugin |
| React Router DOM | Handles URL routing without full page reloads |

## 4.2 Styling and design system

| Technology | Purpose |
|---|---|
| Tailwind CSS | Utility classes for layout, spacing, typography, color, and responsive behavior |
| PostCSS | CSS transformation pipeline |
| Autoprefixer | Adds browser vendor prefixes when necessary |
| shadcn/ui | Project-owned reusable components based on Radix UI |
| Radix UI | Accessible low-level controls such as dialogs, dropdowns, tabs, selects, and alerts |
| CSS custom properties | Defines the semantic design tokens used by Tailwind and shadcn/ui |
| Vazirmatn font family configuration | Supports Persian typography |

## 4.3 Interaction and usability libraries

| Technology | Purpose |
|---|---|
| Lucide React | Icons such as heart, clock, user, search, chef hat, and trash |
| Sonner | Success and error toast notifications |
| Radix Toast | An additional toast system included in the application shell |
| Class Variance Authority | Defines reusable style variants for components |
| clsx | Conditionally combines class names |
| tailwind-merge | Resolves conflicting Tailwind classes |

## 4.4 State and data-related libraries

| Technology | Current role |
|---|---|
| React Context API | Main state-management mechanism used by the application |
| React state hooks | Local page and form state |
| localStorage | Persistent browser-side storage |
| TanStack React Query | Provider is configured, but no actual server query or mutation is used by the feature code |

React Query appears to be included as a foundation for future API integration. At present, all active domain data is managed through React contexts and browser storage.

## 4.5 Testing and code quality

| Technology | Purpose |
|---|---|
| Vitest | Test runner |
| jsdom | Simulated browser environment for tests |
| Testing Library | React component testing support |
| jest-dom | Additional DOM assertions |
| ESLint | Static code-quality checking |
| TypeScript ESLint | TypeScript-aware linting |

The current test folder contains only a minimal example test and setup file, so automated coverage is extremely limited.

---

## 5. Application Startup and Bootstrapping

The browser first loads `index.html`. That document contains the root DOM element used by React.

The startup path is:

```text
index.html
  -> src/main.tsx
      -> React createRoot(...).render(<App />)
          -> src/App.tsx
              -> providers
              -> router
              -> active page
```

### `src/main.tsx`

This is the JavaScript entry point. It performs two jobs:

1. Imports global styles from `src/index.css`.
2. Mounts the root `App` component into the element with ID `root`.

Conceptually:

```tsx
createRoot(document.getElementById("root")!).render(<App />);
```

The exclamation mark tells TypeScript that the developer expects the element to exist.

---

## 6. Root Component and Provider Composition

`src/App.tsx` defines the global application shell.

The component tree is arranged as follows:

```mermaid
flowchart TB
    A[QueryClientProvider]
    B[AuthProvider]
    C[UsersProvider]
    D[RecipesProvider]
    E[FavoritesProvider]
    F[ReviewsProvider]
    G[TooltipProvider]
    H[Toast Components]
    I[BrowserRouter]
    J[Routes]

    A --> B --> C --> D --> E --> F --> G
    G --> H
    G --> I --> J
```

### Why provider order matters

`FavoritesProvider` and `ReviewsProvider` call `useAuth()`, so they must be rendered inside `AuthProvider`.

For example:

- Favorites are loaded using the current user's ID.
- Reviews attach the current user's ID and name to a submitted review.

If those providers were placed outside `AuthProvider`, their calls to `useAuth()` would fail.

### Root-level services

The root also adds:

- Tooltip support
- Radix toast rendering
- Sonner toast rendering
- Browser routing
- A React Query client

---

## 7. Routing Architecture

The application uses `BrowserRouter`, which means routes are handled through the browser History API.

| Route | Page | Purpose | Access |
|---|---|---|---|
| `/` | `Index` | Landing page and featured recipes | Public |
| `/login` | `Login` | User login | Public |
| `/register` | `Register` | User registration | Public |
| `/recipes` | `Recipes` | Searchable and filterable recipe catalog | Public |
| `/recipe/:id` | `RecipeDetail` | Full details for one recipe | Public; favorite/review actions require login |
| `/favorites` | `Favorites` | Saved recipes | Intended for authenticated users |
| `/dashboard` | `Dashboard` | User profile/dashboard | Authenticated |
| `/admin` | `Admin` | Recipe and user administration | Administrator only |
| `*` | `NotFound` | Unknown route fallback | Public |

### Dynamic route

`/recipe/:id` contains a route parameter. For example:

```text
/recipe/2
```

The page reads `2` with `useParams()` and asks `RecipesContext` for the matching recipe.

### Route protection

The administrator page includes an explicit guard:

```text
if the visitor is not authenticated OR is not an admin
    redirect to /login
```

The dashboard also checks for a user before rendering its main content.

However, route protection is entirely client-side. A user can manipulate browser storage, so it is not a secure authorization boundary.

---

## 8. Source Folder Structure

```text
src/
├── assets/
│   └── recipes/                 Recipe images
├── components/
│   ├── admin/                   Admin forms and delete confirmation
│   ├── layout/                  Header, footer, and layout shell
│   ├── recipe/                  Recipe-specific reusable components
│   └── ui/                      shadcn/Radix design-system components
├── contexts/                    Global domain state providers
├── data/                        Recipe types and initial seed data
├── hooks/                       Shared custom hooks
├── lib/                         Utility helpers
├── pages/                       Route-level components
├── test/                        Test configuration and sample test
├── App.tsx                      Root providers and route map
├── index.css                    Global styles and design tokens
└── main.tsx                     Application entry point
```

This is a typical feature-oriented React structure: route-level pages compose smaller feature components, and global state is separated into context modules.

---

## 9. Domain Model

## 9.1 Recipe model

The central domain object is `Recipe`.

```ts
interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  cookTime: number;
  prepTime: number;
  servings: number;
  difficulty: 'آسان' | 'متوسط' | 'سخت';
  category: string;
  ingredients: Ingredient[];
  instructions: string[];
  tips?: string[];
  isFavorite?: boolean;
}
```

Each ingredient contains:

```ts
interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}
```

### Meaning of the fields

- `id`: unique recipe identifier
- `name`: Persian recipe name
- `description`: summary shown on cards and detail views
- `image`: imported local image path or externally entered URL
- `cookTime`: cooking duration in minutes
- `prepTime`: preparation duration in minutes
- `servings`: original number of servings
- `difficulty`: controlled Persian difficulty value
- `category`: category ID such as `main`
- `ingredients`: list of ingredient objects
- `instructions`: ordered cooking steps
- `tips`: optional cooking recommendations

## 9.2 Categories

The seed data defines:

- `all`: all recipes
- `appetizer`: appetizer
- `main`: main dish
- `dessert`: dessert

The category filter uses IDs internally and Persian display labels in the interface.

## 9.3 User model

Authentication uses:

```ts
interface User {
  id: string;
  name: string;
  email: string;
  role: 'guest' | 'member' | 'admin';
  avatar?: string;
  createdAt: Date;
}
```

The separate administration context uses `ManagedUser`, which also stores a plaintext password and a formatted creation date string.

## 9.4 Review model

```ts
interface Review {
  id: string;
  recipeId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}
```

The `recipeId` links a review to a recipe, while `userId` links it to the author.

---

## 10. State Management Architecture

The application divides global state into five contexts.

```mermaid
flowchart LR
    Auth[AuthContext]
    Users[UsersContext]
    Recipes[RecipesContext]
    Favorites[FavoritesContext]
    Reviews[ReviewsContext]

    Auth --> Favorites
    Auth --> Reviews
    Auth -.conceptual user relationship.-> Users
    Recipes -.recipe IDs.-> Favorites
    Recipes -.recipe IDs.-> Reviews
```

The dotted relationships are conceptual rather than enforced database relationships.

---

## 11. Authentication Context

`AuthContext` provides:

- Current user
- Loading state
- Login function
- Registration function
- Logout function
- `isAuthenticated`
- `isAdmin`

### Initial users

Two hard-coded accounts exist in memory:

- Administrator account
- Example member account

### Login workflow

```mermaid
sequenceDiagram
    participant User
    participant LoginPage
    participant AuthContext
    participant MockUsers
    participant Storage as localStorage

    User->>LoginPage: Submit email and password
    LoginPage->>AuthContext: login(email, password)
    AuthContext->>AuthContext: Wait 800 ms
    AuthContext->>MockUsers: Find exact credentials
    alt Credentials valid
        MockUsers-->>AuthContext: User found
        AuthContext->>Storage: Save user without password
        AuthContext-->>LoginPage: true
        LoginPage->>User: Show success and navigate
    else Invalid
        AuthContext-->>LoginPage: false
        LoginPage->>User: Show error toast
    end
```

The 800 ms delay simulates a network call but no network request actually occurs.

### Session restoration

When the application starts, `AuthProvider` checks:

```text
localStorage["recipe_user"]
```

If a value exists, it is parsed and used as the active session.

### Logout

Logout clears React state and removes `recipe_user` from local storage.

### Registration workflow

Registration:

1. Waits 800 ms.
2. Checks the hard-coded in-memory `mockUsers` array for an existing email.
3. Creates a timestamp-based ID.
4. Assigns the `member` role.
5. Pushes the new user into the in-memory array.
6. Logs the new user in.
7. Stores the session in `localStorage`.

### Important limitation

The registered account is pushed only into the JavaScript module's in-memory array. After a full browser reload, that account is no longer in the authentication array, even though the active session may remain stored. Therefore:

- The session may appear to survive.
- Logging out and trying to log in again with that newly registered account may fail.

This is a significant prototype limitation.

---

## 12. Users Administration Context

`UsersContext` manages a separate list of users for the administrator interface.

It supports:

- Add user
- Edit user
- Delete user
- Find user by ID
- Persist user records in `localStorage`

Storage key:

```text
users_data
```

### Important architectural inconsistency

`AuthContext` and `UsersContext` are independent data sources.

This means:

- Adding a user in the admin panel does not add that user to the authentication `mockUsers` array.
- Deleting a user in the admin panel does not necessarily prevent that hard-coded user from logging in.
- Changing a password in the admin panel does not change the password checked by `AuthContext`.
- Registering through the registration page does not add the user to `UsersContext`.

For a presentation, this should be explained as a prototype separation that should be unified through one backend user database in a production version.

---

## 13. Recipes Context

`RecipesContext` is the main recipe repository for most pages.

It provides:

- `recipes`
- `addRecipe`
- `updateRecipe`
- `deleteRecipe`
- `getRecipeById`
- `searchRecipes`
- `getRecipesByCategory`
- `categories`

### Initialization

On first use, it checks:

```text
localStorage["recipes_data"]
```

If no saved value exists, it loads the eight initial recipes from `src/data/recipes.ts`.

### Persistence

Whenever the recipes array changes, an effect serializes it into `localStorage`.

### CRUD operations

#### Add

A new ID is generated with:

```ts
Date.now().toString()
```

The new recipe is appended to the current list.

#### Update

The array is mapped, and the matching recipe is merged with a partial update object.

#### Delete

The matching recipe is removed with `filter()`.

### Search behavior

Search converts the query to lowercase and checks whether it appears in:

- Recipe name
- Recipe description
- Category ID

The search is simple substring matching. It does not use fuzzy search, tokenization, ranking, typo correction, or a backend search index.

### Category behavior

- Selecting `all` returns every recipe.
- Any other category returns recipes with a matching category ID.

---

## 14. Favorites Context

Favorites are stored as an array of recipe IDs rather than full recipe objects.

Example:

```json
["1", "5", "8"]
```

### Per-user persistence

The storage key includes the active user ID:

```text
favorites_<userId>
```

For example:

```text
favorites_2
```

This allows different browser-local favorite lists for different users.

### Workflow

```mermaid
flowchart TD
    Click[User clicks heart]
    Auth{Authenticated?}
    Check{Already favorite?}
    Add[Add recipe ID]
    Remove[Remove recipe ID]
    Save[Save updated array in localStorage]

    Click --> Auth
    Auth -- No --> Login[Redirect to login]
    Auth -- Yes --> Check
    Check -- No --> Add --> Save
    Check -- Yes --> Remove --> Save
```

### Important limitation

The favorites page filters `sampleRecipes`, not the live recipes from `RecipesContext`.

Consequences:

- Admin-created recipes may not appear in Favorites.
- A modified recipe may display its original seed version.
- A deleted seed recipe can still be resolved from the static seed array.

The favorites page should instead use `useRecipes().recipes` as its source of truth.

---

## 15. Reviews Context

Reviews are stored globally under:

```text
recipe_reviews
```

### Loading

JSON does not preserve JavaScript `Date` objects. Therefore, when saved reviews are loaded, each `createdAt` string is explicitly converted back into a `Date`.

### Add or update behavior

A user can have only one review per recipe.

When a review is submitted:

1. Existing review from the same user for the same recipe is removed.
2. A new review object is created.
3. The new review is inserted at the front of the array.

This means editing a review is implemented as replacement rather than an in-place update.

### Average rating

The average is calculated by:

```text
sum of all ratings / number of reviews
```

It is rounded to one decimal place.

### Deletion rule

The delete function removes a review only when:

- Its ID matches the requested review ID.
- Its user ID matches the currently logged-in user's ID.

This is a useful client-side ownership check, but it is not secure without server validation.

---

## 16. Page-by-Page Explanation

## 16.1 Home page (`Index.tsx`)

The home page contains:

- Hero section
- Main site title and description
- Search bar
- Recipe statistics
- Category filter
- Four featured/filtered recipe cards
- Feature highlights
- Links to the full recipes catalog

### Search flow

When the user submits a query, the page navigates to:

```text
/recipes?search=<encoded query>
```

The query is URL encoded with `encodeURIComponent()`.

### Featured recipe flow

The selected category is held in local component state. The page calls `getRecipesByCategory()` and displays only the first four results.

---

## 16.2 Recipes page (`Recipes.tsx`)

This is the primary catalog page.

It uses:

- `useSearchParams()` for URL parameters
- `useState()` for the current text query
- `useMemo()` for filtered results
- `CategoryFilter`
- `SearchBar`
- `RecipeCard`

### Filtering pipeline

```mermaid
flowchart LR
    All[All recipes]
    Category[Filter by selected category]
    Query[Filter by search text]
    Results[Rendered recipe cards]

    All --> Category --> Query --> Results
```

### URL category state

When a category is selected, the page updates the `category` query parameter. This allows category selection to be represented in the URL.

Example:

```text
/recipes?category=main
```

### Search implementation detail

The home page sends a `search` URL parameter. The submitted `Recipes` page initializes its own `searchQuery` state separately, so this flow should be checked carefully: if the state is not initialized from the URL's `search` parameter, the home-page search term may not automatically populate the catalog filter. This is a likely integration defect.

---

## 16.3 Recipe card (`RecipeCard.tsx`)

A card presents a compact summary of a recipe, typically including:

- Image
- Name
- Description
- Preparation/cooking information
- Difficulty
- Serving count
- Category or metadata
- Favorite control
- Link to recipe detail

The card is reusable on the home, catalog, and favorites pages.

The favorite action checks authentication. An unauthenticated visitor is directed toward login rather than modifying favorites.

---

## 16.4 Recipe detail page (`RecipeDetail.tsx`)

This is one of the most feature-rich pages.

It performs the following:

- Reads recipe ID from the route
- Loads the recipe from `RecipesContext`
- Displays image and descriptive metadata
- Displays preparation and cooking times
- Displays difficulty and category
- Lets the user change serving count
- Recalculates ingredient amounts
- Displays instructions
- Displays optional tips
- Supports favorites
- Supports browser sharing
- Supports printing
- Displays reviews and ratings

### Ingredient scaling formula

```text
scaled amount = original amount × selected servings / original servings
```

Example:

If a recipe uses 500 grams of meat for 4 servings and the user chooses 6 servings:

```text
500 × 6 / 4 = 750 grams
```

`useMemo()` is used so the scaled ingredient list is recalculated only when the recipe or selected serving count changes.

### Share behavior

The page uses the Web Share API when `navigator.share` is supported. This usually works best on mobile browsers and supported desktop environments.

A fallback path is necessary for unsupported browsers; the code may use a notification or clipboard-oriented behavior depending on the implementation.

### Print behavior

The print button calls:

```js
window.print()
```

This opens the browser's native print dialog.

### Missing recipe behavior

If no recipe matches the route ID, the page renders a not-found state instead of attempting to access undefined data.

---

## 16.5 Login page (`Login.tsx`)

The login page uses controlled inputs for:

- Email
- Password

It also includes:

- Password visibility toggle
- Submit loading state
- Navigation to registration
- Toast feedback

After successful login, it navigates to another route, normally the dashboard or home page according to the implementation.

---

## 16.6 Registration page (`Register.tsx`)

Registration collects:

- Name
- Email
- Password
- Password confirmation

The page validates client-side conditions such as password confirmation before calling `AuthContext.register()`.

It includes visual loading state and success/error toast messages.

Again, this is a demonstration flow, not secure account creation.

---

## 16.7 Favorites page (`Favorites.tsx`)

The page:

1. Reads favorite recipe IDs from `FavoritesContext`.
2. Filters recipe data to matching IDs.
3. Displays recipe cards.
4. Displays an empty state if there are no favorites.

As noted previously, it currently uses static `sampleRecipes`, which should be replaced with the live recipe context.

---

## 16.8 Dashboard (`Dashboard.tsx`)

The dashboard displays information based on the current user and favorites, including:

- User identity
- Role badge
- Account information
- Favorite count
- Navigation shortcuts
- Administrator shortcut when the user is an admin

This page demonstrates role-aware UI rendering.

### Important distinction

Hiding or showing an admin button is only a presentation behavior. The actual route also performs an admin check, which is better, but secure authorization would still need to happen on a backend.

---

## 16.9 Admin page (`Admin.tsx`)

The administrator interface manages two domains:

- Recipes
- Users

The page includes:

- Admin access guard
- Tab-like domain switching
- Search
- Recipe table/list
- User table/list
- Add dialogs
- Edit dialogs
- Delete confirmation dialogs
- Toast messages

### Recipe administration flow

```mermaid
flowchart TD
    Admin[Administrator]
    Choose{Action}
    AddDialog[Open add recipe dialog]
    EditDialog[Open edit recipe dialog]
    DeleteDialog[Open delete confirmation]
    Context[RecipesContext]
    Storage[localStorage recipes_data]

    Admin --> Choose
    Choose -- Add --> AddDialog --> Context
    Choose -- Edit --> EditDialog --> Context
    Choose -- Delete --> DeleteDialog --> Context
    Context --> Storage
```

### User administration flow

The same pattern is used with `UsersContext` and `users_data`.

The main administrator account with ID `1` cannot be deleted.

---

## 17. Reusable Components

## 17.1 Layout components

### `Layout.tsx`

Wraps route content with the shared header and footer.

Conceptually:

```text
Header
Main page content
Footer
```

### `Header.tsx`

The header responds to authentication and role state.

It can display:

- Navigation links
- Login/register actions
- User menu
- Favorites link
- Dashboard link
- Admin link for administrators
- Logout action
- Mobile navigation

### `Footer.tsx`

Provides consistent site footer content and navigation.

---

## 17.2 Recipe components

### `SearchBar`

A controlled input with submit handling. It does not search directly; instead, it calls an `onSearch` callback supplied by the page.

This makes the component reusable because the parent decides what search means.

### `CategoryFilter`

Reads category definitions from `RecipesContext` and calls `onSelectCategory` when a button is clicked.

### `RecipeCard`

Displays reusable recipe summaries and favorite actions.

### `ServingsCalculator`

Lets the user choose between 1 and 20 servings. It emits the new count to the detail page.

### `StarRating`

Displays star icons and can optionally operate in interactive mode.

### `RecipeReviews`

Composes:

- Rating summary
- Review form
- Review list

### `ReviewForm`

Validates:

- A nonzero star rating
- A comment of at least 10 characters
- A maximum comment length of 500 characters

It simulates a 500 ms API delay before storing the review.

### `ReviewList`

Displays reviews in newest-first order and permits the author to delete their own review.

---

## 17.3 Administrator components

### `RecipeFormDialog`

A controlled dialog for both adding and editing recipes.

It includes dynamic lists for:

- Ingredients
- Instructions
- Tips

The same form component is reused in two modes:

```text
mode = add
mode = edit
```

This reduces code duplication.

### `UserFormDialog`

Handles add/edit operations for users.

### `DeleteConfirmDialog`

A generic confirmation component that accepts:

- Title
- Description
- Open state
- Confirmation callback

It is reused for recipe and user deletion.

---

## 18. UI Component Library Architecture

The `src/components/ui` folder contains shadcn-style components.

These are not a single opaque installed UI package. shadcn/ui usually copies component source into the project, giving the development team direct control over it.

The folder includes controls such as:

- Button
- Input
- Textarea
- Dialog
- Alert dialog
- Select
- Tabs
- Dropdown menu
- Card
- Table
- Toast
- Tooltip
- Accordion
- Sheet
- Sidebar
- Carousel
- Calendar

Many included UI components are not used by the current application pages. They represent available design-system infrastructure rather than active features.

---

## 19. Styling Architecture

The project combines three styling layers:

1. Global CSS and design tokens in `index.css`
2. Tailwind theme extension in `tailwind.config.ts`
3. Utility classes directly in TSX markup

### Semantic colors

Instead of hard-coding every color in every component, Tailwind maps semantic names such as:

- `primary`
- `secondary`
- `background`
- `foreground`
- `muted`
- `destructive`
- `card`
- `border`

These values are backed by CSS variables.

This design makes it easier to update the application's theme consistently.

### Responsive design

The UI uses responsive Tailwind prefixes such as:

- `md:`
- `lg:`
- `2xl:`

Layouts change from single-column mobile views to multi-column desktop views.

### RTL and Persian support

The project is designed around Persian content, including:

- Persian labels
- Right-to-left layout expectations
- Persian date formatting in user administration
- Vazirmatn font configuration
- Persian form styling classes such as `input-persian`

---

## 20. Data Persistence Model

All persistence is in the browser.

| Storage key | Data |
|---|---|
| `recipe_user` | Current authenticated session |
| `recipes_data` | Current recipe list |
| `users_data` | Admin-managed user list |
| `favorites_<userId>` | Favorite recipe IDs for one user |
| `recipe_reviews` | All reviews |

### Browser storage flow

```mermaid
sequenceDiagram
    participant Component
    participant Context
    participant State as React State
    participant LS as localStorage

    Component->>Context: Call add/update/delete action
    Context->>State: Update state
    State-->>Context: Trigger render/effect
    Context->>LS: JSON.stringify and save
    Note over LS: Persists on this browser and origin
```

### Characteristics of localStorage

Advantages for a prototype:

- Simple
- No server setup
- Persists across refreshes
- Easy to demonstrate

Limitations:

- User can inspect and edit it
- No encryption
- No server synchronization
- No multi-device access
- No reliable multi-user consistency
- Usually limited to a few megabytes
- Data can be cleared by the user or browser
- No database constraints or transactions

---

## 21. Build and Development Tooling

## 21.1 Vite configuration

The development server is configured for:

- Host `::`, allowing broader network binding
- Port `8080`
- HMR overlay disabled
- React compilation through SWC
- `@` alias mapped to `src`

Example alias usage:

```ts
import { Button } from '@/components/ui/button';
```

Instead of:

```ts
import { Button } from '../../components/ui/button';
```

This improves readability and reduces fragile relative paths.

## 21.2 Development scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production bundle |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

The archive contains both `package-lock.json` and `bun.lock`, suggesting the project may have been used with npm and Bun at different times. A team should choose one package manager and commit only the appropriate lockfile to avoid dependency-resolution inconsistency.

---

## 22. Runtime Data Flows

## 22.1 Browsing a recipe

```mermaid
sequenceDiagram
    participant User
    participant Router
    participant RecipeDetail
    participant RecipesContext

    User->>Router: Open /recipe/3
    Router->>RecipeDetail: Render with id=3
    RecipeDetail->>RecipesContext: getRecipeById("3")
    RecipesContext-->>RecipeDetail: Recipe object
    RecipeDetail-->>User: Render ingredients and steps
```

## 22.2 Saving a favorite

```mermaid
sequenceDiagram
    participant User
    participant DetailPage
    participant AuthContext
    participant FavoritesContext
    participant Storage as localStorage

    User->>DetailPage: Click favorite
    DetailPage->>AuthContext: Check isAuthenticated
    alt Authenticated
        DetailPage->>FavoritesContext: toggleFavorite(recipeId)
        FavoritesContext->>Storage: Save favorites_userId
    else Not authenticated
        DetailPage-->>User: Show message
        DetailPage->>User: Navigate to login
    end
```

## 22.3 Posting a review

```mermaid
sequenceDiagram
    participant User
    participant ReviewForm
    participant ReviewsContext
    participant Storage as localStorage

    User->>ReviewForm: Select stars and enter comment
    ReviewForm->>ReviewForm: Validate rating and length
    ReviewForm->>ReviewForm: Wait 500 ms
    ReviewForm->>ReviewsContext: addReview(...)
    ReviewsContext->>ReviewsContext: Replace user's prior review
    ReviewsContext->>Storage: Save recipe_reviews
    ReviewForm-->>User: Success toast
```

## 22.4 Administrator editing a recipe

```mermaid
sequenceDiagram
    participant Admin
    participant AdminPage
    participant Dialog
    participant RecipesContext
    participant Storage as localStorage

    Admin->>AdminPage: Click edit
    AdminPage->>Dialog: Pass selected recipe
    Dialog-->>Admin: Pre-filled form
    Admin->>Dialog: Submit changes
    Dialog->>AdminPage: onSave(partial recipe)
    AdminPage->>RecipesContext: updateRecipe(id, updates)
    RecipesContext->>Storage: Persist recipes_data
    AdminPage-->>Admin: Success toast
```

---

## 23. Security Assessment

The current system should be described as a **functional UI prototype**, not a secure authentication or administration platform.

### Main security issues

1. Credentials are hard-coded in frontend source.
2. Managed passwords are stored in plaintext.
3. Authentication data is stored in editable browser storage.
4. Admin role is trusted from client-side state.
5. There is no server-side authorization.
6. Users can modify recipe, user, favorite, and review data through browser developer tools.
7. There is no password hashing.
8. There is no session expiration.
9. There is no CSRF strategy because there is no backend session system.
10. There is no rate limiting.
11. There is no server-side validation.
12. External image URLs entered by admins are not processed through controlled storage.

### Production security requirements

A production implementation should include:

- Server-side authentication
- Password hashing with Argon2 or bcrypt
- Secure session cookies or carefully implemented JWTs
- Role checks on every protected backend endpoint
- Request validation
- Database constraints
- Rate limiting
- Audit logging
- Secure image upload handling
- HTTPS
- Secret management through environment variables

---

## 24. Architectural Strengths

1. Clear separation between pages, reusable components, contexts, and data.
2. Strong use of TypeScript domain types.
3. Reusable layouts and form dialogs.
4. Good component composition.
5. Responsive Tailwind-based design.
6. Appropriate use of route parameters and URL search parameters.
7. User-specific favorite storage keys.
8. Review ownership logic.
9. One-review-per-user-per-recipe logic.
10. Ingredient scaling isolated with `useMemo()`.
11. Accessible UI foundations through Radix UI.
12. Centralized semantic design tokens.
13. Persian and RTL-oriented presentation.
14. Administrator and member interface separation.
15. A structure that can be migrated to a real API without rewriting the entire UI.

---

## 25. Architectural Weaknesses and Defects

## 25.1 No backend or database

All state exists in one browser. Two users on different devices do not share data.

## 25.2 Authentication and user administration are disconnected

`AuthContext` and `UsersContext` should share one source of truth.

## 25.3 Registration is not durably reusable for login

New credentials are not persisted into the authentication user repository.

## 25.4 Favorites use static recipe data

The favorites page should use `RecipesContext`, not `sampleRecipes`.

## 25.5 React Query is configured but unused

This adds complexity without current benefit. It becomes valuable after API integration.

## 25.6 Minimal automated testing

Only a sample test exists. Critical logic is not covered.

## 25.7 Client-only route protection

The admin guard improves user experience but does not provide real security.

## 25.8 Timestamp IDs

`Date.now()` can collide in edge cases and is not appropriate as a distributed database identifier. UUIDs or database-generated IDs would be better.

## 25.9 Search is basic

Search has no ranking, normalization, fuzzy matching, or Persian text normalization.

## 25.10 Potential query-parameter mismatch

The home page navigates with `?search=...`, while the recipes page maintains a separate `searchQuery` state. The page should explicitly initialize or synchronize its search state from the URL.

## 25.11 Two toast systems

Both Radix-based Toaster and Sonner are mounted. The application mainly uses Sonner. Standardizing on one system would reduce duplication.

## 25.12 Multiple lockfiles

Keeping npm and Bun lockfiles together may lead to inconsistent installations.

---

## 26. Recommended Production Architecture

A clean future architecture could be:

```mermaid
flowchart TB
    subgraph Client[Frontend]
        React[React + TypeScript]
        Router[React Router]
        Query[React Query]
        UI[Tailwind + shadcn/ui]
    end

    subgraph Server[Backend API]
        API[Node.js API]
        Auth[Auth and RBAC]
        Validation[Schema Validation]
        Services[Recipe/User/Review Services]
    end

    subgraph Persistence[Persistence]
        DB[(PostgreSQL)]
        Object[Object Storage for Images]
        Cache[(Optional Redis)]
    end

    React --> Router
    React --> Query
    React --> UI
    Query -->|HTTPS JSON| API
    API --> Auth
    API --> Validation
    API --> Services
    Services --> DB
    Services --> Object
    Services --> Cache
```

### Suggested backend resources

#### Authentication

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

#### Recipes

```text
GET    /api/recipes
GET    /api/recipes/:id
POST   /api/recipes
PATCH  /api/recipes/:id
DELETE /api/recipes/:id
```

#### Favorites

```text
GET    /api/me/favorites
POST   /api/me/favorites/:recipeId
DELETE /api/me/favorites/:recipeId
```

#### Reviews

```text
GET    /api/recipes/:id/reviews
PUT    /api/recipes/:id/review
DELETE /api/recipes/:id/review
```

#### Administration

```text
GET    /api/admin/users
POST   /api/admin/users
PATCH  /api/admin/users/:id
DELETE /api/admin/users/:id
```

---

## 27. Suggested Database Design

```mermaid
erDiagram
    USERS ||--o{ FAVORITES : creates
    USERS ||--o{ REVIEWS : writes
    RECIPES ||--o{ FAVORITES : saved_as
    RECIPES ||--o{ REVIEWS : receives
    RECIPES ||--o{ INGREDIENTS : contains
    RECIPES ||--o{ INSTRUCTIONS : contains
    RECIPES ||--o{ TIPS : contains
    CATEGORIES ||--o{ RECIPES : classifies

    USERS {
        uuid id PK
        string name
        string email UK
        string password_hash
        string role
        timestamp created_at
    }

    RECIPES {
        uuid id PK
        string name
        text description
        string image_url
        int prep_time
        int cook_time
        int servings
        string difficulty
        uuid category_id FK
        timestamp created_at
        timestamp updated_at
    }

    INGREDIENTS {
        uuid id PK
        uuid recipe_id FK
        string name
        decimal amount
        string unit
        int position
    }

    INSTRUCTIONS {
        uuid id PK
        uuid recipe_id FK
        text instruction
        int position
    }

    TIPS {
        uuid id PK
        uuid recipe_id FK
        text tip
        int position
    }

    REVIEWS {
        uuid id PK
        uuid user_id FK
        uuid recipe_id FK
        int rating
        text comment
        timestamp created_at
        timestamp updated_at
    }

    FAVORITES {
        uuid user_id FK
        uuid recipe_id FK
        timestamp created_at
    }

    CATEGORIES {
        uuid id PK
        string slug UK
        string name
        string icon
    }
```

Important constraints should include:

- Unique email per user
- Unique favorite pair `(user_id, recipe_id)`
- Unique review pair `(user_id, recipe_id)`
- Rating restricted to 1-5
- Foreign keys with appropriate delete behavior

---

## 28. Migration Plan from Prototype to Production

### Phase 1: Stabilize the frontend

- Fix favorites to use `RecipesContext`.
- Synchronize recipe search with URL parameters.
- Merge authentication and managed-user concepts.
- Standardize notifications.
- Add unit and integration tests.

### Phase 2: Introduce an API layer

- Create API client modules.
- Replace direct context CRUD logic with asynchronous API calls.
- Use React Query for server state.
- Keep contexts only for true client-global state such as authentication UI state.

### Phase 3: Add secure authentication

- Move credentials to backend storage.
- Hash passwords.
- Add secure sessions.
- Implement server-side role checks.

### Phase 4: Add database and storage

- Move recipes, users, favorites, and reviews to PostgreSQL.
- Move recipe images to object storage.
- Add migrations and seed scripts.

### Phase 5: Testing and deployment

- Add frontend tests.
- Add backend unit and integration tests.
- Add end-to-end tests with Playwright or Cypress.
- Add CI/CD.
- Deploy frontend and backend independently.
- Add monitoring, logs, and backups.

---

## 29. Testing Strategy

### Unit tests

Test pure logic such as:

- Ingredient scaling
- Average rating calculation
- Category filtering
- Search matching
- Favorite toggling
- Review replacement behavior

### Component tests

Test:

- Login validation
- Registration validation
- Recipe card rendering
- Category filter interaction
- Review form validation
- Admin dialog behavior

### Integration tests

Test complete flows:

- Login and logout
- Browse and favorite a recipe
- Add and edit a review
- Admin creates and edits a recipe
- Admin creates and deletes a user

### End-to-end tests

A browser-level suite should verify:

1. Visitor opens home page.
2. Visitor searches for a recipe.
3. Visitor opens recipe details.
4. Visitor is redirected to login when favoriting.
5. Member logs in and saves the recipe.
6. Member submits a review.
7. Admin logs in and changes recipe data.

---

## 30. Performance Considerations

The current data set is small, so client-side filtering is fast. With thousands of recipes, production architecture should add:

- Paginated API responses
- Debounced search
- Server-side search and filtering
- Image resizing and modern formats
- Lazy loading
- Route-level code splitting
- Caching through React Query
- CDN delivery for static assets

The large shadcn UI folder does not necessarily mean every component is included in the final bundle. Modern bundlers can tree-shake unused modules, although imports and package behavior should still be reviewed.

---

## 31. Accessibility Considerations

The use of Radix UI provides a strong foundation for:

- Keyboard behavior
- Focus management
- Dialog semantics
- Accessible dropdowns and selects
- Screen-reader-friendly primitives

Additional checks should cover:

- Meaningful image `alt` text
- Visible focus indicators
- Color contrast
- Correct form labels
- RTL screen-reader behavior
- Keyboard access to star ratings
- Error messages connected to fields
- Reduced-motion support

---

## 32. Deployment Model

Because the current project is static after building, it can be deployed to any static host, such as:

- Netlify
- Vercel
- Cloudflare Pages
- GitHub Pages with route configuration
- Nginx
- An object-storage static website

The deployment must support SPA fallback routing: requests such as `/recipe/2` should return `index.html`, allowing React Router to handle the route.

### Production build flow

```text
Source code
  -> npm install
  -> npm run build
  -> Vite generates dist/
  -> static host serves dist/
```

No Node.js application server is required to serve the current built frontend, although a backend will be required for production data and authentication.

---

## 33. Presentation-Friendly Summary

### One-sentence description

“My Kitchen is a Persian React single-page recipe platform that demonstrates recipe discovery, personalized favorites, reviews, user accounts, and admin management using reusable TypeScript components and browser-side persistence.”

### Architecture statement

“The application follows a frontend SPA architecture: React Router selects pages, pages compose reusable UI components, Context providers manage domain state, and localStorage simulates persistent storage.”

### Most important technical limitation

“The system currently has no backend or database, so authentication and administration are demonstrations rather than secure production features.”

### Most important future improvement

“The next architectural step is to move users, recipes, favorites, and reviews to a server API and database, then use React Query to synchronize the frontend with that backend.”

---

## 34. Suggested Presentation Flow

1. Introduce the business problem and target users.
2. Demonstrate the home and recipe search experience.
3. Explain React SPA routing.
4. Show the source folder structure.
5. Explain the recipe domain model.
6. Explain Context-based state management.
7. Demonstrate ingredient scaling.
8. Demonstrate authentication, favorites, and reviews.
9. Demonstrate the admin panel.
10. Explain localStorage persistence.
11. Clearly state prototype limitations.
12. Present the recommended production architecture.
13. Finish with security, testing, and deployment improvements.

---

## 35. Final Evaluation

The project is a well-structured frontend prototype with a polished Persian user interface and a broad set of realistic application workflows. Its strongest areas are component reuse, separation of domain contexts, TypeScript modeling, responsive UI design, and the breadth of demonstrated functionality.

Its primary architectural weakness is that features normally owned by a backend are implemented in the browser. This creates inconsistencies between authentication and user administration and prevents secure or shared multi-user operation.

For an academic or portfolio presentation, the correct framing is:

- **What it is now:** a complete interactive frontend prototype.
- **What it demonstrates:** UI architecture, routing, state management, CRUD workflows, personalization, and role-aware interfaces.
- **What it needs next:** a secure backend API, unified database, server-side authorization, durable authentication, stronger testing, and production deployment infrastructure.

That distinction makes the presentation technically accurate and demonstrates a mature understanding of both the current implementation and its path toward a real-world system.
