# Admin Guide

## Admin Features

### What Admins Can Do:
1. ✅ View all users in the system
2. ✅ View all cards (from all users)
3. ✅ Edit/Delete any user's cards
4. ✅ Change user roles (make User → Admin or Admin → User)
5. ✅ Delete users and their cards

### Regular Users Can:
- ✅ View only their own cards
- ✅ Create, edit, delete only their own cards

## Creating an Admin User

### Method 1: Using Script (Recommended)

```bash
cd backend-todo
npm run create-admin <email> <password> [name]
```

**Example:**
```bash
npm run create-admin admin@example.com password123 "Admin User"
```

### Method 2: Direct Node Command

```bash
cd backend-todo
node scripts/createAdmin.js admin@example.com password123 "Admin User"
```

### Method 3: Manually in MongoDB

You can also manually update a user's role in MongoDB:

```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "Admin" } }
)
```

## Admin API Endpoints

All admin endpoints require:
- Valid JWT token (logged in)
- Admin role

### 1. Get All Users
```
GET /api/admin/users
```
Returns list of all users (without passwords)

### 2. Get All Cards (All Users)
```
GET /api/admin/cards
```
Query parameters:
- `page` - Page number
- `limit` - Items per page
- `search` - Search by title
- `status` - Filter by status
- `priority` - Filter by priority
- `userId` - Filter by specific user
- `sortBy` - Sort field
- `sortOrder` - asc or desc

### 3. Update User Role
```
PUT /api/admin/users/:id/role
Body: { "role": "Admin" } or { "role": "User" }
```

### 4. Delete User
```
DELETE /api/admin/users/:id
```
Deletes user and all their cards

## Security Notes

- Admin cannot delete their own account
- Admin cannot remove their own admin role
- All admin routes are protected with JWT + role check
- Regular users cannot access admin endpoints

## Testing Admin Features

1. Create an admin user using the script
2. Login with admin credentials
3. Test admin endpoints using Postman or frontend

## Frontend Integration

To use admin features in frontend:
1. Check user role: `user.role === 'Admin'`
2. Show admin panel/buttons only for admins
3. Call admin API endpoints with JWT token
