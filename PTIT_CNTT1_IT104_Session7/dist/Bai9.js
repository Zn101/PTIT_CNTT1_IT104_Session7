class User {
    constructor(id) {
        this.posts = [];
        this.followers = [];
        this.id = id;
    }
    createPost(content, id) {
        const post = new Post(id, this.id, content);
        this.posts.push(post);
        return post;
    }
    comment(post, commentContent, id) {
        const comment = new Comment(id, this.id, commentContent);
        post.addComment(comment);
        return comment;
    }
    follow(user) {
        if (this.followers.indexOf(user) === -1) {
            this.followers.push(user);
        }
    }
    likePost(post) {
        post.addLike(this);
    }
    viewFeed() {
        const feed = [];
        this.followers.forEach(follower => {
            feed.push(...follower.posts);
        });
        return feed;
    }
}
class Post {
    constructor(id, userId, content) {
        this.likes = [];
        this.comments = [];
        this.id = id;
        this.userId = userId;
        this.content = content;
    }
    addLike(user) {
        if (this.likes.indexOf(user) === -1) {
            this.likes.push(user);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class Comment {
    constructor(id, userId, content) {
        this.replies = [];
        this.id = id;
        this.userId = userId;
        this.content = content;
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
const user1 = new User("Nguyen A");
const user2 = new User("Nguyen B");
user1.follow(user2);
const user2Post = user2.createPost("1", "hello");
user1.likePost(user2Post);
user2.comment(user2Post, "nice", "1");
console.log(user1.viewFeed());
export {};
