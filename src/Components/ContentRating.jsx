
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state={
        likes:0,
        dislike:0,
        totalRatings:0,
           handleLike:()=>{
this.setState((prevState)=>({
    likes:prevState.likes+1,
    totalRatings:prevState.totalRatings+1

}));
           },
        handleDisLike:()=>{
            this.setState((prevState)=>({
                dislike:prevState.dislike+1,
                totalRatings:prevState.totalRatings+1
            }));
        }
         };
       

  }
  render() {
    return (
     <div class='content-rating'>
        <p> Did you like doomsday ? </p>
        <div class='rating-buttons'>
            <button class="like-button" onClick={this.state.handleLike}>Like ({this.state.likes})</button>
            <button class='dislike-button' onClick={this.state.handleDisLike}>Dislike ({this.state.dislike})</button>
            <p> Totla Rating = {this.state.totalRatings} </p>
        </div>
        </div>
    );
  }
}

export default ContentRating;
