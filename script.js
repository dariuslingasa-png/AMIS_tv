// Ensure video plays on all browsers
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('bg-video');
    
    // Force play on load
    video.play().catch(function(error) {
        console.log('Video autoplay failed:', error);
    });
    
    // Replay video when it ends (backup for loop attribute)
    video.addEventListener('ended', function() {
        this.currentTime = 0;
        this.play();
    });
});

// Optional: Add click to unmute functionality
document.addEventListener('click', function() {
    const video = document.getElementById('bg-video');
    if (video.muted) {
        video.muted = false;
    }
});
