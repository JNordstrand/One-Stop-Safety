@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  -webkit-font-smoothing: antialiased;
}

body {
  color: #20242e;
  background-color: #f6f7f9;
}

/* Make embedded Caspio DataPage tables behave responsibly inside cards */
.caspio-embed table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.caspio-embed {
  padding: 0.5rem 1rem 1rem;
}
