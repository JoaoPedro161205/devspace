# Modelo de dados — DevSpace

Schema completo em `apps/api/prisma/schema.prisma`.

## Domínios principais

```mermaid
erDiagram
  User ||--o| Profile : has
  User ||--o| SocialLinks : has
  User ||--o| UserSettings : has
  User ||--o{ Post : writes
  User ||--o{ Follow : follows
  Post ||--o{ Comment : has
  Post ||--o{ Like : has
  Post }o--o{ Tag : tagged
  Community ||--o{ CommunityMember : members
  Community ||--o{ CommunityPost : posts
  Question ||--o{ Answer : answers
  User ||--o{ Project : owns
  User ||--o{ Conversation : chats
  Conversation ||--o{ Message : messages
  Company ||--o{ Job : posts
  User ||--o{ Notification : receives
```

## Grupos de entidades

| Grupo | Entidades |
|-------|-----------|
| Identity | User, Role, Permission, Session, RefreshToken, Device, LoginHistory, EmailVerification, PasswordReset |
| Profile | Profile, SocialLinks, Experience, Education, Portfolio, Achievement, UserSettings |
| Content | Post, Comment, Reply, Article, Draft, Snippet, Story, Poll, Tag, Topic |
| Engagement | Like, Reaction, Bookmark, SavedPost, Vote, Follow, FriendRequest |
| Knowledge | Question, Answer |
| Community | Community, CommunityMember, CommunityPost |
| Career | Project, Repository, Job, Company, Application, Event, Meetup |
| Messaging | Conversation, Chat, Message, Attachment |
| Media | File, Image, Video |
| Growth | Badge, Level, XPHistory, Recommendation |
| Platform | Notification, Report, ModerationLog, AuditLog, FeatureFlag, APIKey, Webhook |
| Billing | Subscription, Invoice, Payment |
| AI / Analytics | AIConversation, PromptHistory, Usage, AnalyticsEvent, SearchHistory |

## Seeds

`pnpm db:seed` cria ~28 usuários, posts, comunidades, Q&A, empresas e vagas para desenvolvimento.
