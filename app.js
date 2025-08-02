  const randomNumber = Math.floor(Math.random() * 6) + 1;
      const emojiContainer = document.getElementById("emoji");
      
      let emoji;
      switch (randomNumber) {
        case 1:
          emoji = "😊";
          break;
        case 2:
          emoji = "❤️❤️";
          break;
        case 3:
          emoji = "🌟🌟🌟";
          break;
        case 4:
          emoji = "🌈🌈🌈🌈";
          break;
        case 5:
          emoji = "🍕🍕🍕🍕🍕";
          break;
        case 6:
        default:
          emoji = "🐱🐱🐱🐱🐱🐱";
          break;
      }
      emojiContainer.textContent = emoji;
      console.log(`Random number generated: ${randomNumber}`);