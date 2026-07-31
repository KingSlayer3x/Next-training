import Hello from '../../components/Hello';

const Home = () => {
  console.log('What type of server are you?');
  return (
    <main>
      <div className='text-5xl'>Hello from Home</div>
      <Hello />
    </main>
  );
}

export default Home