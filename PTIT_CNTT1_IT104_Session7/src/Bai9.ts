class User {
    public id: string;
    public posts: Post[] = [];
    public followers: User[] = [];

    constructor(id: string) {
        this.id = id;
    }

    createPost(content: string, id: string): Post {
        const post = new Post(id, this.id, content);
        this.posts.push(post);
        return post;
    }

    comment(post: Post, commentContent: string, id: string): Comment {
        const comment = new Comment(id, this.id, commentContent);
        post.addComment(comment);
        return comment;
    }

    follow(user: User): void {
        if (this.followers.indexOf(user) === -1) {
            this.followers.push(user);
        }
    }

    likePost(post: Post): void {
        post.addLike(this);
    }

    viewFeed(): Post[] {
        const feed: Post[] = [];
        this.followers.forEach(follower => {
            feed.push(...follower.posts);
        });
        return feed;
    }
}

class Post {
    public id: string;
    public likes: User[] = [];
    public comments: Comment[] = [];
    public userId: string;
    public content: string;

    constructor(id: string, userId: string, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
    }

    addLike(user: User): void {
        if (this.likes.indexOf(user) === -1) {
            this.likes.push(user);
        }
    }
    addComment(comment: Comment): void {
        this.comments.push(comment);
    }
}

class Comment {
    public id: string;
    public userId: string;
    public content: string;
    public replies: Comment[] = [];

    constructor(id: string, userId: string, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
    }
    addReply(reply: Comment): void {
        this.replies.push(reply);
    }
}

const user1 = new User("Nguyen A");
const user2 = new User("Nguyen B    ");

user1.follow(user2);

const user2Post = user2.createPost("1" ,"hello");
user1.likePost(user2Post);
user2.comment(user2Post, "nice", "1");

console.log(user1.viewFeed());
