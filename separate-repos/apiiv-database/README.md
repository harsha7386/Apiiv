# APIIV Database Setup

## MySQL Database for APIIV Global Solutions

### Setup Instructions:

1. **Run the SQL script:**
   ```sql
   -- Copy and paste create-database.sql into MySQL Workbench
   ```

2. **For PlanetScale (Production):**
   - Create database: `apiiv-db`
   - Run the table creation script
   - Get connection details

### Database Schema:

- **Table**: `inquiries`
- **Fields**: id, name, email, phone, company, message, type, status, created_at, updated_at

### Connection Details:
- **Local**: localhost:3306
- **Production**: Use PlanetScale connection string