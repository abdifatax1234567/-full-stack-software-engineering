# Umoja Community – Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.
2. As a member, I want to search for communities by name so that I can find specific groups easily.
3. As a member, I want to view community details so that I can understand the purpose of each community.
4. As a member, I want to create a community so that people with similar interests can connect.
5. As a member, I want to join a community so that I can participate in discussions.
6. As a member, I want to create posts so that I can share information and ideas.
7. As an admin, I want to manage communities so that the platform remains organized.
8. As an admin, I want to manage members so that the community remains safe and useful.

## 2. Roles

### Admin
- Manage users and members.
- Create, update and delete communities.
- Moderate posts and comments.
- Monitor platform activities.

### Member
- View and search communities.
- Join communities.
- Create posts and comments.
- Participate in community discussions.

## 3. Entities

### User
- id
- name
- email
- password
- role
- createdAt

### Community
- id
- name
- description
- type
- createdAt

### Membership
- id
- userId
- communityId
- joinedAt
- status

### Post
- id
- userId
- communityId
- title
- content
- createdAt

### Comment
- id
- postId
- userId
- content
- createdAt

## 4. API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Get a community by ID |
| POST | /api/communities | Create a new community |
| POST | /api/communities/:id/join | Join a community |
| GET | /api/posts | Get posts |
| POST | /api/posts | Create a post |
| POST | /api/posts/:id/comments | Add a comment |

**Implementation note:** The three community endpoints (GET all, GET by ID and POST) are the endpoints implemented in Week 1. The other endpoints are part of the planned API design for future development.
