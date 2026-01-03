import "./App.css";
import {
  FormControl,
  InputGroup,
  Container,
  Button,
  Card,
  Row,
  Dropdown,
} from "react-bootstrap";
import { useState } from 'react';

function App() {
  const [selectedMood, setSelectedMood] = useState("");
  const [albums, setAlbums] = useState([]);

  // Mood to search terms mapping
  const moodToSearch = {
    'happy': 'happy upbeat pop dance party feel good',
    'sad': 'sad melancholy acoustic indie folk emotional',
    'anxious': 'calm ambient chill relaxing peaceful meditation',
    'energetic': 'workout pump up rock electronic high energy',
    'romantic': 'love songs romantic R&B soul slow',
    'motivated': 'motivational inspiring hip hop rap confident',
    'nostalgic': 'nostalgic throwback 90s 2000s indie alternative'
  };

  const moodEmojis = {
    'happy': '😊',
    'sad': '😢', 
    'anxious': '😰',
    'energetic': '⚡',
    'romantic': '💕',
    'motivated': '💪',
    'nostalgic': '✨'
  };

  async function search() {
    if (!selectedMood) {
      alert("Please select how you're feeling!");
      return;
    }

    try {
      const response = await fetch(
        `https://jukebox-backend-production-1df6.up.railway.app/api/spotify/music?mood=`+ selectedMood
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch music');
      }
      
      const data = await response.json();
      setAlbums(data.albums.items);
    } catch (error) {
      console.error('Error searching:', error);
      alert('Failed to fetch music. Please try again.');
    }
  }

  return (
    <div style={{ backgroundColor: '#2a2a2a', minHeight: '100vh', paddingBottom: '50px' }}>
      <Container style={{ marginTop: '20px', paddingTop: '20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#1DB954' }}>
          🎵 How are you feeling today? 🎵
        </h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <Dropdown>
            <Dropdown.Toggle 
              variant="success" 
              id="mood-dropdown"
              style={{
                backgroundColor: '#1DB954',
                borderColor: '#1DB954',
                fontSize: '18px',
                padding: '12px 20px',
                minWidth: '200px'
              }}
            >
              {selectedMood ? moodEmojis[selectedMood] + ' ' + selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1) : 'Select Your Mood'}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {Object.keys(moodToSearch).map((mood) => (
                <Dropdown.Item 
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  style={{ fontSize: '16px' }}
                >
                  {moodEmojis[mood]} {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
          
          <Button 
            onClick={search}
            style={{
              marginLeft: '15px',
              backgroundColor: '#1DB954',
              borderColor: '#1DB954',
              fontSize: '18px',
              padding: '12px 20px'
            }}
          >
            Find Albums
          </Button>
        </div>

        {selectedMood && (
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#b3b3b3' }}>
            Finding albums for when you're feeling <strong>{selectedMood}</strong>...
          </p>
        )}
      </Container>

      <Container>
        <Row
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-around",
            alignContent: "center",
          }}
        >
          {albums.map((album) => {
            return (
              <Card
                key={album.id}
                style={{
                  backgroundColor: "white",
                  width: '280px',
                  height: '480px',
                  margin: "15px",
                  borderRadius: "8px",
                  marginBottom: "30px",
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Card.Img
                  src={album.images[0]?.url}
                  style={{
                    width: '280px',
                    height: '280px',
                    objectFit: 'cover',
                    borderRadius: "8px 8px 0 0",
                  }}
                />
                <Card.Body style={{ 
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '15px'
                }}>
                  <Card.Title
                    style={{
                      fontWeight: "bold",
                      fontSize: "16px",
                      color: "black",
                      marginBottom: "10px",
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {album.name}
                  </Card.Title>
                  <Card.Text
                    style={{
                      color: "black",
                      fontSize: "14px",
                      marginBottom: "auto"
                    }}
                  >
                    Artist: {album.artists[0]?.name}<br />
                    Release Date: {album.release_date}
                  </Card.Text>
                  <Button
                    href={album.external_urls.spotify}
                    style={{
                      backgroundColor: "black",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "14px",
                      borderRadius: "5px",
                      padding: "10px",
                      width: "100%",
                      marginTop: "10px"
                    }}
                  >
                    Album Link
                  </Button>
                </Card.Body>
              </Card>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}

export default App;