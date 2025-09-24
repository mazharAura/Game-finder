import { List, ListItem, Skeleton, SkeletonText } from "@chakra-ui/react";
import React from "react";

export const GenresListSkleton = () => {
  return (
    <>
      <List>
        {/* <Skeleton height="200px" /> */}
        <ListItem paddingY='5px'>
          <SkeletonText />
        </ListItem>
      </List>
    </>
  );
};

export default GenresListSkleton;
